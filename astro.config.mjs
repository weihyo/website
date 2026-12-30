import {defineConfig} from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
export default defineConfig({
  site: process.env.SITE_URL || 'https://weihyo-astro.studentweis.workers.dev',
  integrations: [mdx(), sitemap()],
  markdown: {shikiConfig: {theme:'github-dark'}}
});
