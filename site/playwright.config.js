import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: 'test/pages',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  failOnFlakyTests: !!process.env.CI,
  retries: process.env.CI ? 0 : 1,
  reporter: [['list']],
  use: { ...devices['Desktop Chrome'], baseURL: 'http://127.0.0.1:4173', viewport: { width: 1280, height: 800 } },
  projects: [
    { name: 'checks', testMatch: 'checks.spec.js' },
    { name: 'screenshots', testMatch: 'screenshots.spec.js' },
  ],
  webServer: {
    command: 'npx wrangler dev --env local --port 4173 --ip 127.0.0.1',
    url: 'http://127.0.0.1:4173',
    reuseExistingServer: false,
    timeout: 120000,
  },
});
