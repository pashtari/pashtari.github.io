#!/usr/bin/env node
/**
 * Regenerate public/og.jpg, the picture shown when the site is shared.
 *
 *     npm run og
 *
 * The card is a page that exists only on the dev server (src/dev/og.astro).
 * This starts that server, photographs the page with a locally installed
 * Chrome or Chromium, and saves a 1200 x 630 JPEG. If the browser is not found,
 * point CHROME at it; extra browser flags can go in CHROME_FLAGS.
 */
import { execFile, spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { dev } from 'astro';
import sharp from 'sharp';

const WIDTH = 1200;
const HEIGHT = 630;
const root = fileURLToPath(new URL('..', import.meta.url));

function findBrowser() {
  const candidates = [
    process.env.CHROME,
    'google-chrome',
    'google-chrome-stable',
    'chromium',
    'chromium-browser',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
  ].filter(Boolean);
  for (const candidate of candidates) {
    if (spawnSync(candidate, ['--version'], { stdio: 'ignore' }).status === 0) return candidate;
  }
  throw new Error('No Chrome or Chromium found. Set CHROME to the path of the browser.');
}

const browser = findBrowser();
const scratch = mkdtempSync(join(tmpdir(), 'og-'));
const server = await dev({ root, logLevel: 'warn', server: { host: '127.0.0.1', port: 4391 } });

try {
  const shot = join(scratch, 'card.png');
  const flags = [
    '--headless=new',
    '--hide-scrollbars',
    '--disable-gpu',
    '--force-device-scale-factor=1',
    `--window-size=${WIDTH},${HEIGHT}`,
    // Time for the fonts and the photograph.
    '--virtual-time-budget=10000',
    `--screenshot=${shot}`,
    ...(process.env.CHROME_FLAGS?.split(/\s+/).filter(Boolean) ?? []),
  ];
  // Asynchronous on purpose: the dev server answering the browser lives in this process.
  await promisify(execFile)(browser, [...flags, `http://127.0.0.1:${server.address.port}/og`]);

  const out = join(root, 'public', 'og.jpg');
  const info = await sharp(shot)
    .extract({ left: 0, top: 0, width: WIDTH, height: HEIGHT })
    .jpeg({ quality: 90, chromaSubsampling: '4:4:4', mozjpeg: true })
    .toFile(out);
  console.log(`public/og.jpg  ${info.width} x ${info.height}  ${(info.size / 1000).toFixed(0)} kB`);
} finally {
  await server.stop();
  rmSync(scratch, { recursive: true, force: true });
}
