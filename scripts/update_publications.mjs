#!/usr/bin/env node
/**
 * Refresh src/data/scholar.json from the public Google Scholar profile.
 *
 *     npm run publications
 *
 * The file is a snapshot of the profile's list of works: title, authors, venue,
 * year and citation count. src/data/publications.ts chooses the "Selected
 * publications" from it. The deployment workflow runs this once a week.
 *
 * Google Scholar has no API and sometimes refuses automated requests. When the
 * page cannot be read, or looks wrong, the snapshot is left as it is and the
 * script still exits successfully, so the site keeps building from the last
 * good copy. Pass --strict to fail instead.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const FILE = fileURLToPath(new URL('../src/data/scholar.json', import.meta.url));
const strict = process.argv.includes('--strict');
const snapshot = JSON.parse(readFileSync(FILE, 'utf8'));

function giveUp(reason) {
  const message = `Publication data not refreshed: ${reason}. Keeping the snapshot of ${snapshot.updated}.`;
  // An annotation on the workflow run, where there is one.
  console.log(process.env.GITHUB_ACTIONS ? `::warning title=Google Scholar::${message}` : message);
  process.exit(strict ? 1 : 0);
}

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', hellip: '…' };
const text = (html = '') =>
  html
    .replace(/<[^>]+>/g, '')
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number(dec)))
    .replace(/&([a-z]+);/gi, (whole, name) => ENTITIES[name] ?? whole)
    .replace(/\s+/g, ' ')
    .trim();

async function fetchProfile() {
  // One page holds up to 100 works; robots.txt allows this address for crawlers.
  const url = `${snapshot.profile}&hl=en&pagesize=100`;
  const response = await fetch(url, {
    headers: {
      'User-Agent':
        'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36',
      'Accept-Language': 'en',
    },
    signal: AbortSignal.timeout(30_000),
  });
  if (!response.ok) throw new Error(`Google Scholar answered HTTP ${response.status}`);
  return response.text();
}

function parse(html) {
  const rows = html.match(/<tr class="gsc_a_tr">.*?<\/tr>/gs) ?? [];
  return rows.map((row) => {
    const grey = [...row.matchAll(/<div class="gs_gray">(.*?)<\/div>/gs)].map((m) => text(m[1]));
    const year = Number(text(row.match(/class="gsc_a_h[^"]*">(.*?)<\/span>/s)?.[1]));
    return {
      // The record's id on Google Scholar, for a link to it.
      id: row.match(/citation_for_view=[^:"&]+:([\w-]+)/)?.[1] ?? '',
      title: text(row.match(/class="gsc_a_at">(.*?)<\/a>/s)?.[1]),
      authors: grey[0] ?? '',
      // "Journal 12 (3), 45-67, 2024": the year has a field of its own.
      venue: (grey[1] ?? '').replace(/,\s*\d{4}$/, '').replace(/,\s*0$/, ''),
      year: Number.isFinite(year) ? year : 0,
      citations: Number(text(row.match(/class="gsc_a_ac[^"]*">(.*?)<\/a>/s)?.[1])) || 0,
    };
  });
}

let html;
try {
  html = await fetchProfile();
} catch (error) {
  // A second try after a pause: the first refusal is often temporary.
  await new Promise((resolve) => setTimeout(resolve, 20_000));
  try {
    html = await fetchProfile();
  } catch {
    giveUp(error.message);
  }
}

const works = parse(html).filter((work) => work.title);
if (works.length === 0) giveUp('the page held no list of works (probably a robot check)');
if (works.length < snapshot.works.length * 0.6) {
  giveUp(`the page listed ${works.length} works where the snapshot has ${snapshot.works.length}`);
}
if (!/id="gsc_bpf_more"[^>]*\bdisabled\b/.test(html)) {
  console.log('Note: the profile has more works than one page shows; only the first 100 were read.');
}

// A stable order, so the file changes only when the data does.
works.sort((a, b) => b.year - a.year || a.title.localeCompare(b.title, 'en'));

if (JSON.stringify(works) === JSON.stringify(snapshot.works)) {
  console.log(`Publication data unchanged: ${works.length} works, as on ${snapshot.updated}.`);
} else {
  const updated = new Date().toISOString().slice(0, 10);
  writeFileSync(FILE, `${JSON.stringify({ profile: snapshot.profile, updated, works }, null, 2)}\n`);
  console.log(`Publication data updated: ${works.length} works from Google Scholar.`);
}
