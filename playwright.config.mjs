import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests/browser',
  fullyParallel: true,
  workers: 2,
  use: {
    baseURL: 'http://127.0.0.1:4175',
    browserName: 'chromium',
    channel: process.env.STUDY_BROWSER_CHANNEL || undefined,
    trace: 'retain-on-failure',
  },
  webServer: [
    { command: 'node study/preview.mjs --fixtures', url: 'http://127.0.0.1:4175/case-studies.html' },
    { command: 'node study/preview.mjs --production', url: 'http://127.0.0.1:4176/case-studies.html' },
  ],
});
