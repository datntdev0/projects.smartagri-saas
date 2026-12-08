import { test, expect } from '@playwright/test';

const idpUrl = process.env.IDP_URL ?? 'http://localhost:5001';

test.describe('identity provider', () => {
  test('GET /.well-known/openid-configuration returns discovery document', async ({ request }) => {
    const response = await request.get(`${idpUrl}/.well-known/openid-configuration`);
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.issuer).toBe('http://localhost:5001/');
  });
});
