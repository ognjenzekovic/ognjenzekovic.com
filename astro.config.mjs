// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // The live address. Astro uses it for canonical URLs and the sitemap.
  site: 'https://ognjenzekovic.com',
  integrations: [sitemap()],
});
