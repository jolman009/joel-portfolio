// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { site } from './src/data/site.ts';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // Your production URL. Used for canonical links, Open Graph tags and the sitemap.
  site: site.url,
  integrations: [sitemap()],
  build: {
    // Inline small stylesheets to save a network request on first load.
    inlineStylesheets: 'auto',
  },
});
