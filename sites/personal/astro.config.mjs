import {defineConfig} from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
export default defineConfig({
  site: process.env.SITE_URL || 'https://weihyo.dev',
  integrations: [mdx(), sitemap()],
  markdown: {shikiConfig: {theme:'github-dark'}}
});
