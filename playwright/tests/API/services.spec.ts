import { test, expect } from '@playwright/test';

for (const name of ['admin', 'coop', 'farm', 'trace']) {
  test.describe(`srv-${name}`, () => {
    test(`GET /srv-${name}/health returns 200`, async ({ request }) => {
      const response = await request.get(`/srv-${name}/health`);
      expect(response.status()).toBe(200);
    });

    test(`GET /srv-${name}/api/v1/info returns service info`, async ({ request }) => {
      const response = await request.get(`/srv-${name}/api/v1/info`);
      expect(response.status()).toBe(200);
      expect(response.headers()['content-type']).toContain('application/json');
      const body = await response.json();
      expect(body.service).toBe(name);
      expect(typeof body.version).toBe('string');
    });
  });
}
