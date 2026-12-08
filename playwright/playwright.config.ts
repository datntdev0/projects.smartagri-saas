/**
 * Playwright configuration for Smartagri (API + E2E).
 *
 * NOTE: there is intentionally NO `webServer` section. The local stack
 * (Aspire AppHost: gateway, services, identity provider and the Angular /
 * React / Flutter apps) is started separately and must be running before the
 * tests are executed. All URLs are configurable through environment variables:
 *
 *   GATEWAY_URL  (default http://localhost:5000)
 *   IDP_URL      (default http://localhost:5001)
 *   ADMIN_URL    (default http://localhost:4200)
 *   TRACE_URL    (default http://localhost:5173)
 *   FARM_URL     (default http://localhost:5174)
 */
import { defineConfig, devices } from '@playwright/test';

export const urls = {
  gateway: process.env.GATEWAY_URL ?? 'http://localhost:5000',
  idp: process.env.IDP_URL ?? 'http://localhost:5001',
  admin: process.env.ADMIN_URL ?? 'http://localhost:4200',
  trace: process.env.TRACE_URL ?? 'http://localhost:5173',
  farm: process.env.FARM_URL ?? 'http://localhost:5174',
};

export default defineConfig({
  testDir: './tests',
  retries: process.env.CI ? 2 : 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    trace: 'retain-on-failure',
  },
  projects: [
    {
      name: 'API',
      testDir: './tests/API',
      use: { baseURL: urls.gateway },
    },
    {
      name: 'E2E',
      testDir: './tests/E2E',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
