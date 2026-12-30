import tls from 'node:tls';
import { defineConfig, devices } from '@playwright/test';

// The company network inspects HTTPS with its own certificate, which Windows trusts but Node does not.
// Trust the Windows certificates too, so API requests work with certificate checking still on.
// Needs Node 24.5+ (older versions skip this).
if (process.platform === 'win32' && typeof tls.setDefaultCACertificates === 'function') {
  tls.setDefaultCACertificates([
    ...tls.getCACertificates('default'),
    ...tls.getCACertificates('system'),
  ]);
}

export default defineConfig({
  testDir: './tests',
  timeout: 70 * 1000,
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: 1,
  reporter: [
    ['html'],
    ['allure-playwright', { outputFolder: 'allure-results' }],
  ],
  use: {
    baseURL: 'https://www.tutorialspoint.com',
    navigationTimeout: 60 * 1000,
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});