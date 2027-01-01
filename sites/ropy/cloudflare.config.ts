import { bindings, defineConfig } from 'cf/config';

export default defineConfig(({ isPreview }) => ({
  worker: {
    name: 'website-ropy',
    compatibilityDate: '2026-12-01',
    entrypoint: './worker.mjs',
    env: { ASSETS: bindings.assets() },
    domains: isPreview ? [] : ['ropy.weihyo.dev'],
    assets: { notFoundHandling: '404-page' },
    workersDev: true,
    previewUrls: true,
  },
}));
