# pashtari.github.io

The source of [pashtari.github.io](https://pashtari.github.io/), the academic homepage of Pooya Ashtari.
It is a static site built with [Astro](https://astro.build/) and published by GitHub Pages.

## Working on it

Astro 7 needs Node 22.23.4 or newer; the deployment uses Node 24.

```sh
npm install
npm run dev       # the site at http://localhost:4321, reloading as you edit
npm run build     # the production site, written to dist/
npm run preview   # serve dist/ as GitHub Pages will
npm run check     # type-check the components and the data
```

## Editing the content

Everything personal is data in `src/data/`. The components read it, so most updates never touch markup.

| File              | What it holds                                                               |
| ----------------- | --------------------------------------------------------------------------- |
| `site.ts`         | Name, role, introduction, links, and the conference announcement            |
| `research.ts`     | The two featured papers: text, authors, numbers, links                      |
| `publications.ts` | The rule for the selected publications, and how each one is shown           |
| `scholar.json`    | A snapshot of the Google Scholar profile, rewritten by a script             |
| `projects.ts`     | The project showcase                                                        |
| `background.ts`   | Positions, degrees, honours, research interests                             |

Common changes:

- **Publications.** The list updates itself: see "Selected publications" below.
- **Remove the announcement band.** Set `announcement.enabled` to `false` in `site.ts`. The band also
  hides itself after the date in `announcement.until`, so it never outlives the conference.
- **Announce something else.** Change the headline, the items and `until` in the same object.
- **Replace the portrait.** Put the new photograph at `src/assets/portrait/headshot.jpg`, then rebuild
  the social card (see below).
- **Update the CV.** Edit `cv/cv.tex`, then run `npm run cv`. It builds the PDF with pdfLaTeX and moves it
  to `public/pooya-ashtari-cv.pdf`, the file the hero, the contact section and the footer link to (through
  `links.cv` in `site.ts`). Commit both. It needs a TeX distribution with `latexmk` and the `sourcesanspro`
  and `sourcecodepro` packages; without the fonts it falls back to Helvetica. Keep the CV to two pages.

### Selected publications

The list is chosen by a rule, not by hand. A work on the Google Scholar profile is listed when any of
these holds:

- its first author is Pooya Ashtari;
- it has more than 50 citations;
- it was published at a top-tier AI venue (NeurIPS, ICML, ICLR, CVPR, ICCV, ECCV, SIGGRAPH, AAAI, IJCAI,
  TPAMI, IJCV, JMLR), whatever the position in the author list and the number of citations. Workshop
  papers do not count.

The threshold and the venues (`TOP_VENUES`) are at the top of `src/data/publications.ts`.

- `npm run publications` reads the public profile page and rewrites `src/data/scholar.json` (titles,
  authors, venues, years and citation counts). The deployment workflow runs it on every deployment and
  once a week, and commits the file when it has changed.
- Google Scholar has no API and sometimes refuses automated requests. The script then leaves the snapshot
  alone and the site builds from the last good copy; the workflow run shows a warning. If that keeps
  happening on GitHub, run `npm run publications` on your own computer and push.
- A work the rule selects is shown from its entry in `details` in `publications.ts` when there is one:
  full author names, the venue as published, and links. Without an entry it is shown as Google Scholar
  lists it, with abbreviated names and a link to its record there. To give a new paper the full treatment,
  copy an entry, list the authors in order and mark yourself with `me`.
- Google Scholar often keeps listing an accepted paper as an arXiv preprint. Its entry in `details` then
  carries the real venue, and the venue rule reads that one too.
- To keep a duplicate record out of the list, add the start of its title to `HIDDEN`.

GitHub pauses scheduled workflows in a repository that has had no activity for 60 days, and sends an email
first; a push or a manual run from the Actions tab starts them again.

### Figures

Figures live in `src/assets/figures/` and are placed by the `Figure` component:

```astro
<Figure n={12} src={myFigure} alt="What the figure shows, for someone who cannot see it.">
  The caption.
  <Fragment slot="credit">From the paper, CC BY 4.0.</Fragment>
</Figure>
```

Raster images are resized and converted to AVIF and WebP at build time, so add the original at full
quality. SVG is used as it is. Figure numbers are given by hand through `n`; keep them in page order.

## Generated assets

Three kinds of files in the repository are produced by scripts. They are committed, so a normal build needs
none of these tools.

| Asset                                                    | Rebuild with                        | Needs                                |
| -------------------------------------------------------- | ----------------------------------- | ------------------------------------ |
| Social card: `public/og.jpg`                             | `npm run og`                        | Chrome or Chromium                   |
| Equations: `src/assets/equations/*.svg`                  | `python scripts/build_equations.py` | LaTeX with Libertinus, and `dvisvgm` |
| Extra letters: `src/assets/fonts/inter-latin-ext-a.woff2` | `python scripts/build_fonts.py`     | `pip install fonttools brotli`       |

`npm run og` starts the dev server, photographs the page `src/dev/og.astro` (which exists only in
development) and writes a 1200 × 630 JPEG. Set `CHROME` if the browser is not found, and `CHROME_FLAGS` for
extra flags, such as `--no-sandbox` inside a container.

The site is set in Inter, served from the `@fontsource-variable/inter` package as it ships. Its Latin file
lacks a few letters that names such as Pižurica need, so `build_fonts.py` cuts those from the package's
Latin Extended file into one small file.

## Publishing

The workflow in `.github/workflows/deploy.yml` builds the site and deploys it to GitHub Pages on every push
to `main`. To set it up once:

1. Create an empty public repository named `pashtari.github.io` (no README, license or `.gitignore`).
2. Push this project to its `main` branch.
3. In the repository, open **Settings → Pages** and, under **Build and deployment**, set **Source** to
   **GitHub Actions**.
4. The run started by that first push can fail at its deploy step, because Pages was not yet switched on.
   Open the **Actions** tab, choose **Deploy to GitHub Pages** and press **Run workflow**.

The site is then served at `https://pashtari.github.io/`. Project sites such as
`https://pashtari.github.io/inro/` come from their own repositories and are not affected.

To use a custom domain, add `public/CNAME` with the domain and change `site` in `astro.config.mjs` and
`url` in `src/data/site.ts`, along with the sitemap address in `public/robots.txt`.

## Layout

```
src/
  data/         the content
  components/   one component per section, plus Figure, Lightbox, Icon, …
  layouts/      the page shell: metadata, fonts, header, footer
  pages/        index and 404
  styles/       design tokens and base styles
  assets/       figures, fonts, equations, the portrait photograph
  dev/          pages that exist only under `npm run dev` (the social card)
public/         files served as they are: favicon, social card, the CV's PDF, robots.txt
cv/             the CV's LaTeX source
scripts/        the asset generators described above
```

## Credits and licenses

The code of this site is available under the [MIT license](LICENSE). The license does not cover the
content: the text, the CV (with its source) and the portrait photograph are © Pooya Ashtari, all rights
reserved, and the figures and fonts keep the licenses of their sources.

| Material                                                                  | Source                                                                                           | Licence          |
| ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ | ---------------- |
| `futon-forward-pass.svg`, `futon-results-image.svg`, `futon-kodim19.png`, `futon-bound-interval.svg` | FUTON paper, [arXiv:2602.13414](https://arxiv.org/abs/2602.13414)     | CC BY 4.0        |
| `futon-poster.png`                                                        | The FUTON poster for NeurIPS 2026                                                                | © the authors    |
| `largo-overview.png`, `largo-layer.png`                                   | LARGO paper, [arXiv:2605.06086](https://arxiv.org/abs/2605.06086)                                | CC BY 4.0        |
| `deconver-architecture.png`                                               | Deconver paper, [arXiv:2504.00302](https://arxiv.org/abs/2504.00302)                             | CC BY 4.0        |
| `qmf-flower-jpeg.png`, `qmf-flower-qmf.png`                               | [QMF repository](https://github.com/pashtari/qmf); the photograph is from the CLIC dataset       | MIT              |
| `factorizer-nmf-components.png`                                           | Factorizer paper, [Medical Image Analysis 84, 102706](https://doi.org/10.1016/j.media.2022.102706) | CC BY 4.0        |
| Inter (and the letters cut from it by `scripts/build_fonts.py`)           | [Inter](https://github.com/rsms/inter), through Fontsource                                       | SIL OFL 1.1      |
| Equations, set by LaTeX in Libertinus Math and stored as outlines         | [Libertinus](https://github.com/alerque/libertinus)                                              | SIL OFL 1.1      |
| GitHub, LinkedIn and Google Scholar marks                                 | [Simple Icons](https://simpleicons.org/)                                                         | CC0; trademarks of their owners |
