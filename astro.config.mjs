// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';

/**
 * Routes that exist only under `astro dev`: the social card is a page that
 * `npm run og` photographs into public/og.jpg, never a published URL.
 * @returns {import('astro').AstroIntegration}
 */
function devOnlyRoutes() {
  return {
    name: 'dev-only-routes',
    hooks: {
      'astro:config:setup': ({ command, injectRoute }) => {
        if (command === 'dev') {
          injectRoute({ pattern: '/og', entrypoint: './src/dev/og.astro' });
        }
      },
    },
  };
}

// The characters in Inter's Latin file, as @fontsource-variable/inter declares them.
/** @type {[string, ...string[]]} */
const latin = [
  'U+0000-00FF', 'U+0131', 'U+0152-0153', 'U+02BB-02BC', 'U+02C6', 'U+02DA', 'U+02DC', 'U+0304', 'U+0308',
  'U+0329', 'U+2000-206F', 'U+20AC', 'U+2122', 'U+2191', 'U+2193', 'U+2212', 'U+2215', 'U+FEFF', 'U+FFFD',
];

export default defineConfig({
  // A user site lives at the domain root, so there is no `base`.
  site: 'https://pashtari.github.io',
  compressHTML: true,
  // One page, so the styles travel with it: nothing else has to arrive before first paint.
  build: { inlineStylesheets: 'always' },
  integrations: [sitemap(), devOnlyRoutes()],
  fonts: [
    {
      // Inter, the one typeface of the site: the variable Latin files from
      // @fontsource-variable/inter, unmodified.
      provider: fontProviders.local(),
      name: 'Inter',
      cssVariable: '--font-inter',
      fallbacks: ['system-ui', 'Segoe UI', 'Helvetica Neue', 'Arial', 'sans-serif'],
      options: {
        variants: [
          {
            weight: '100 900',
            style: 'normal',
            src: ['@fontsource-variable/inter/files/inter-latin-wght-normal.woff2'],
            unicodeRange: latin,
          },
          {
            weight: '100 900',
            style: 'italic',
            src: ['@fontsource-variable/inter/files/inter-latin-wght-italic.woff2'],
            unicodeRange: latin,
          },
          {
            // Latin Extended-A, for names such as Pižurica: see scripts/build_fonts.py
            weight: '100 900',
            style: 'normal',
            src: ['./src/assets/fonts/inter-latin-ext-a.woff2'],
            unicodeRange: ['U+0100-017F'],
          },
        ],
      },
    },
  ],
});
