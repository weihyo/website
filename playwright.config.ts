import { defineConfig } from '@playwright/test';

function preview(site: string, port: number) {
  return {
    command: `pnpm --filter @weihyo/${site} preview --ignore-lock --host 127.0.0.1 --port ${port}`,
    url: `http://127.0.0.1:${port}/`,
  };
}

export default defineConfig({
  testDir: './scripts',
  testMatch: '*.spec.ts',
  forbidOnly: true,
  use: { channel: process.env.PLAYWRIGHT_CHANNEL, locale: 'en-US' },
  webServer: [preview('personal', 4321), preview('ropy', 4322)],
});
