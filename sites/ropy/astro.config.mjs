import { defineConfig } from 'astro/config';

// Keep /changelog as changelog.html for Workers static assets and direct uploads.
export default defineConfig({
  site: 'https://ropy.weihyo.dev',
  build: { format: 'file' },
  trailingSlash: 'never',
});
