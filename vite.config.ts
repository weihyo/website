import { defineConfig } from 'vite-plus';

export default defineConfig({
  lint: {
    categories: { correctness: 'error' },
    options: { typeAware: true, typeCheck: true },
    // The unpublished blog templates need a content collection that is not registered.
    ignorePatterns: [
      '**/dist/**',
      '**/.astro/**',
      '**/.cloudflare/**',
      '**/.wrangler/**',
      'sites/personal/src/drafts/**',
      'sites/personal/src/posts.ts',
      'sites/personal/src/components/List.astro',
    ],
  },
  fmt: {
    singleQuote: true,
    printWidth: 100,
    ignorePatterns: [
      '**/*.md',
      'pnpm-lock.yaml',
      '**/dist/**',
      '**/.astro/**',
      '**/.cloudflare/**',
      '**/.wrangler/**',
      'sites/ropy/src/data/releases.json',
    ],
  },
});
