import { test, expect } from '@playwright/test';

const adminUrl = process.env.ADMIN_URL ?? 'http://localhost:4200';
const traceUrl = process.env.TRACE_URL ?? 'http://localhost:5173';
const farmUrl = process.env.FARM_URL ?? 'http://localhost:5174';

test.describe('apps home pages', () => {
  test('Admin (Angular) shows "Smartagri Admin"', async ({ page }) => {
    const response = await page.goto(adminUrl);
    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle(/Smartagri Admin/);
    await expect(page.getByRole('heading', { name: /Smartagri Admin/ }).first()).toBeVisible();
  });

  test('Trace (React) shows the product origin lookup heading', async ({ page }) => {
    const response = await page.goto(traceUrl);
    expect(response?.status()).toBe(200);
    await expect(
      page.getByRole('heading', { name: 'Smartagri Trace — product origin lookup' }),
    ).toBeVisible();
  });

  test('Farm (Flutter web) loads and mounts the Flutter view', async ({ page }) => {
    const response = await page.goto(farmUrl);
    expect(response?.status()).toBe(200);
    // Flutter renders to canvas; wait for the engine to mount its host element.
    await page.locator('flutter-view, flt-glass-pane').first().waitFor({ state: 'attached', timeout: 60_000 });
    // Text is only exposed through the semantics tree, which Flutter enables lazily.
    await page.evaluate(() => {
      (document.querySelector('flt-semantics-placeholder') as HTMLElement | null)?.click();
    });
    const title = await page.title();
    const semanticsText = page.getByText('Smartagri Farm').first();
    const found = await semanticsText.waitFor({ state: 'attached', timeout: 10_000 }).then(() => true, () => false);
    expect(found || /Smartagri/i.test(title)).toBe(true);
  });
});
