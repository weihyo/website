import { defineConfig, triggers } from 'cf/config';

export default defineConfig(({ isPreview }) => ({
  worker: {
    name: 'website-personal',
    compatibilityDate: '2025-06-01',
    triggers: isPreview ? [] : [triggers.fetch({ pattern: 'weihyo.dev/*', zone: 'weihyo.dev' })],
    assets: { notFoundHandling: '404-page' },
    workersDev: true,
    previewUrls: true,
  },
}));
