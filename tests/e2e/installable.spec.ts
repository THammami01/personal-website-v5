import { expect, test } from '@playwright/test';

interface Manifest {
  start_url: string;
  lang: string;
  icons: { src: string; sizes: string }[];
}

for (const [route, lang] of [
  ['/', 'en'],
  ['/de/', 'de'],
] as const) {
  test(`${route} can be installed as an app`, async ({ page, request }) => {
    await page.goto(route);
    const href = await page.locator('link[rel="manifest"]').getAttribute('href');
    expect(href).toBe(`${route}manifest.webmanifest`);
    const manifest = (await (await request.get(href ?? '')).json()) as Manifest;
    expect(manifest).toMatchObject({ start_url: route, lang });

    await expect(page.locator('link[rel="icon"]')).toHaveAttribute('href', '/icon.png');
    const apple = await page.locator('link[rel="apple-touch-icon"]').getAttribute('href');
    const icons = [...manifest.icons, { src: apple ?? '', sizes: '180x180' }];
    for (const { src, sizes } of icons) {
      const size = await page.evaluate(async (url) => {
        const image = new Image();
        image.src = url;
        await image.decode();
        return `${image.naturalWidth}x${image.naturalHeight}`;
      }, src);
      expect(size, src).toBe(sizes);
    }

    // Chrome's own check, the one that decides whether it offers to install the site.
    const chrome = await page.context().newCDPSession(page);
    const { errors } = await chrome.send('Page.getAppManifest');
    expect(errors).toEqual([]);
    const { installabilityErrors } = await chrome.send('Page.getInstallabilityErrors');
    expect(installabilityErrors).toEqual([]);
  });
}
