// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Set SITE_URL when deploying (e.g. SITE_URL=https://wildmongolia.org npm run build)
const site = process.env.SITE_URL ?? 'https://wildmongolia.example';
// Set BASE_PATH when the site is served from a sub-folder (GitHub Pages project sites: /<repo>)
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'ignore',
  i18n: {
    locales: ['mn', 'en'],
    defaultLocale: 'mn',
    routing: {
      prefixDefaultLocale: true,
      redirectToDefaultLocale: false,
    },
  },
  integrations: [
    sitemap({
      filter: (page) => !/\/(contact-sheet|type-test)\/?$/.test(page),
      i18n: {
        defaultLocale: 'mn',
        locales: { mn: 'mn-MN', en: 'en' },
      },
    }),
  ],
  image: {
    responsiveStyles: false,
  },
  prefetch: {
    prefetchAll: false,
    defaultStrategy: 'hover',
  },
});
