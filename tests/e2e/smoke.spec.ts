import { expect, test } from '@playwright/test';
import { langOf, routes } from './routes';

test('the sitemap lists every page in both languages', () => {
  expect(routes.length).toBeGreaterThanOrEqual(10);
  expect(routes.filter((r) => langOf(r) === 'de')).toHaveLength(routes.length / 2);
});

for (const route of routes) {
  test(`${route} renders @mobile`, async ({ page }) => {
    const response = await page.goto(route);
    expect(response?.status()).toBe(200);
    await expect(page.locator('html')).toHaveAttribute('lang', langOf(route));
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('main#main')).toHaveCount(1);
    await expect(page).toHaveTitle(/Tarek Hammami/);
    // Nothing is wider than the viewport.
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
}

test('unknown addresses get the bilingual 404 page with status 404', async ({ page }) => {
  const response = await page.goto('/does-not-exist/');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Seite nicht gefunden' })).toBeVisible();
});

test('the CV files are PDFs', async ({ request }) => {
  for (const file of ['/cv/tarek-hammami-cv-en.pdf', '/cv/tarek-hammami-lebenslauf-de.pdf']) {
    const response = await request.get(file);
    expect(response.status()).toBe(200);
    expect((await response.body()).subarray(0, 5).toString()).toBe('%PDF-');
  }
});

test('metadata files exist', async ({ request }) => {
  for (const file of [
    '/robots.txt',
    '/sitemap.xml',
    '/llms.txt',
    '/og.png',
    '/de/og.png',
    '/icon.png',
  ]) {
    expect((await request.get(file)).status(), file).toBe(200);
  }
});
