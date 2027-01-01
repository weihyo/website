import cloudflare from '@astrojs/cloudflare';
import { defineConfig } from 'astro/config';

// Keep /changelog as changelog.html for Workers static assets and direct uploads.
export default defineConfig({
  adapter: cloudflare({ imageService: 'passthrough', prerenderEnvironment: 'node' }),
  session: false,
  // Static mode drops the custom release Worker. Both pages opt into prerendering.
  output: 'server',
  site: 'https://ropy.weihyo.dev',
  build: { format: 'file' },
  trailingSlash: 'never',
});
