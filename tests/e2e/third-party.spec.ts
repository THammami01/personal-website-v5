import { expect, test } from '@playwright/test';
import { routes } from './routes';

// CLAUDE.md hard rule 3: everything comes from the site's own origin.
for (const route of routes) {
  test(`${route} makes first-party requests only`, async ({ page, baseURL }) => {
    const origin = new URL(baseURL ?? '').origin;
    const foreign: string[] = [];
    page.on('request', (request) => {
      const url = new URL(request.url());
      if (url.protocol === 'data:' || url.protocol === 'blob:') return;
      if (url.origin !== origin) foreign.push(request.url());
    });
    await page.goto(route, { waitUntil: 'networkidle' });
    // Scroll to the end so anything loaded lazily is requested too.
    await page.evaluate(() => {
      window.scrollTo(0, document.body.scrollHeight);
    });
    await page.waitForLoadState('networkidle');
    expect(foreign).toEqual([]);
    expect(await page.context().cookies()).toEqual([]);
  });
}
