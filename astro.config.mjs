// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { site as business } from './src/data/site.ts';

const publicUrl = process.env.SITE || business.url;

// https://astro.build/config
export default defineConfig({
  site: publicUrl || undefined,
  integrations: publicUrl ? [sitemap()] : [],
});
