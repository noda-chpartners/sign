// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { site as business } from './src/data/site.ts';

const publicUrl = process.env.SITE || business.url;

// https://astro.build/config
export default defineConfig({
  site: publicUrl,
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
      changefreq: 'weekly',
      lastmod: new Date(),
    }),
  ],
});
