import { expect, test } from '@playwright/test';
import { routes } from './routes';

// Internal links and in-page anchors. External links are checked weekly by lychee (CI).
test('every internal link resolves', async ({ page, request, baseURL }) => {
  const origin = new URL(baseURL ?? '').origin;
  const checked = new Map<string, number>();
  const brokenAnchors: string[] = [];

  for (const route of routes) {
    await page.goto(route);
    const hrefs = await page
      .locator('a[href]')
      .evaluateAll((links) => links.map((a) => (a as HTMLAnchorElement).href));
    for (const href of hrefs) {
      const url = new URL(href);
      if (url.origin !== origin) continue;
      const target = url.pathname;
      if (!checked.has(target))
        checked.set(target, (await request.get(target, { maxRedirects: 0 })).status());
      if (url.hash) {
        const html = await (await request.get(target)).text();
        if (!html.includes(`id="${url.hash.slice(1)}"`))
          brokenAnchors.push(`${route} -> ${url.pathname}${url.hash}`);
      }
    }
  }

  const broken = [...checked]
    .filter(([, status]) => status !== 200)
    .map(([path, status]) => `${path}: ${status}`);
  expect(broken).toEqual([]);
  expect(brokenAnchors).toEqual([]);
});

test('links that leave the site, and only those, show the arrow', async ({ page, baseURL }) => {
  const origin = new URL(baseURL ?? '').origin;
  const wrong: string[] = [];
  let external = 0;

  for (const route of routes) {
    await page.goto(route);
    const links = await page.locator('a[href]').evaluateAll((els) =>
      els.map((a) => ({
        href: (a as HTMLAnchorElement).href,
        marked:
          a.querySelector('svg') !== null &&
          /\((external link|externer Link)\)$/.test(a.textContent),
      })),
    );
    for (const { href, marked } of links) {
      const leaves = href.startsWith('http') && new URL(href).origin !== origin;
      if (leaves) external += 1;
      if (leaves !== marked) wrong.push(`${route} -> ${href}`);
    }
  }

  expect(wrong).toEqual([]);
  expect(external).toBeGreaterThan(0);
});
