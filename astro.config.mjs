// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://productpope.com',
  // WordPress URLs end with a slash: /slug/ — keep them identical.
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [sitemap()],
});
