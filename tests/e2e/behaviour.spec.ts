import { expect, test, type Locator } from '@playwright/test';
import { inProgress } from '../../src/content/in-progress';
import { routes } from './routes';

test.describe('theme', () => {
  test.use({ colorScheme: 'dark' });

  test('follows the system, and the toggle choice is remembered', async ({ page }) => {
    await page.goto('/');
    const html = page.locator('html');
    await expect(html).not.toHaveAttribute('data-theme');
    const toggle = page.getByRole('button', { name: 'Dark theme' });
    await expect(toggle).toHaveAttribute('aria-pressed', 'true');

    await toggle.click();
    await expect(html).toHaveAttribute('data-theme', 'light');
    await expect(toggle).toHaveAttribute('aria-pressed', 'false');

    await page.goto('/de/');
    await expect(html).toHaveAttribute('data-theme', 'light');
    await expect(page.getByRole('button', { name: 'Dunkles Design' })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
    expect(await page.context().cookies()).toEqual([]);
  });
});

test('the language switch leads to the same page in the other language', async ({ page }) => {
  await page.goto('/privacy/');
  const switcher = page.getByRole('banner').getByRole('list', { name: 'Language' });
  await switcher.getByRole('link', { name: /^DE/ }).click();
  await expect(page).toHaveURL(/\/de\/datenschutz\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'de');
  await expect(
    page
      .getByRole('banner')
      .getByRole('list', { name: 'Sprache' })
      .getByRole('link', { name: /^DE/ }),
  ).toHaveAttribute('aria-current', 'true');
});

test('copy address copies and announces', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/', { waitUntil: 'networkidle' });
  const button = page.locator('#contact .copy-email');
  await expect(button).toHaveText(/Copy address/);
  await button.click();
  await expect(button).toHaveText(/Copied/);
  await expect(page.locator('#contact [aria-live="polite"]')).toHaveText('Email address copied');
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    'contact@tarekhammami.com',
  );
});

test('a case study card opens its page, from the link and from the rest of the row', async ({
  page,
}) => {
  test.skip(
    process.env.SITE_ENV === 'production' && inProgress.has('work'),
    'Selected work is in progress',
  );
  await page.goto('/');
  const card = page.locator('#work article').first();
  const title = await card.getByRole('heading').innerText();
  const pageTitle = page.getByRole('heading', { level: 1 });

  const link = card.getByRole('link', { name: 'Read case study' });
  // Screen readers hear which case study it is.
  await expect(link).toContainText(title);
  await link.click();
  await expect(pageTitle).toHaveText(title);

  await page.goto('/');
  await card.click({ position: { x: 5, y: 5 } });
  await expect(pageTitle).toHaveText(title);
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('quotes show in full, and controls that would do nothing are hidden', async ({ page }) => {
    await page.goto('/');
    const top = page.getByRole('region', { name: 'Tarek Hammami' });
    await expect(top.getByText('contact@tarekhammami.com')).toBeVisible();
    await expect(page.getByRole('button', { disabled: false })).toHaveCount(0);
    for (const quote of await page.locator('blockquote p').all())
      await expect(quote).toHaveCSS('-webkit-line-clamp', 'none');
  });
});

test.describe('testimonials', () => {
  const lines = (quote: Locator) =>
    quote.evaluate((el) =>
      Math.round(el.clientHeight / parseFloat(getComputedStyle(el).lineHeight)),
    );

  test('quotes show three lines at most, and "Read more" opens the rest', async ({ page }) => {
    await page.goto('/');
    const section = page.getByRole('region', { name: 'Testimonials' });
    for (const quote of await section.locator('blockquote p').all())
      expect(await lines(quote)).toBeLessThanOrEqual(3);

    const card = section
      .getByRole('listitem')
      .filter({ has: page.getByRole('button') })
      .first();
    const quote = card.locator('blockquote p');
    await card.getByRole('button', { name: 'Read more' }).click();
    expect(await lines(quote)).toBeGreaterThan(3);
    await card.getByRole('button', { name: 'Read less' }).click();
    expect(await lines(quote)).toBe(3);
  });

  test('every photo loads', async ({ page }) => {
    await page.goto('/');
    const section = page.getByRole('region', { name: 'Testimonials' });
    const photos = section.locator('img');
    await expect(photos).toHaveCount(await section.locator('blockquote').count());
    for (const photo of await photos.all()) {
      await photo.scrollIntoViewIfNeeded();
      await expect(photo).toHaveJSProperty('complete', true);
      await expect(photo).not.toHaveJSProperty('naturalWidth', 0);
    }
  });

  test.describe('on a phone', () => {
    test.use({ viewport: { width: 390, height: 844 } });

    test('three show, and the toggle opens the rest', async ({ page }) => {
      await page.goto('/');
      const section = page.getByRole('region', { name: 'Testimonials' });
      const quotes = section.locator('blockquote');
      const shown = quotes.filter({ visible: true });
      const total = await quotes.count();
      await expect(shown).toHaveCount(3);
      await section.getByText(`${total - 3} more testimonials`).click();
      await expect(shown).toHaveCount(total);
    });
  });
});

test('every logo loads and is named', async ({ page }) => {
  await page.goto('/');
  const logos = page.getByRole('region', { name: 'Worked with' }).getByRole('img');
  await expect(logos).toHaveCount(6);
  for (const logo of await logos.all()) {
    await expect(logo).toHaveAccessibleName(/.+/);
    const url = await logo.evaluate(
      (el) => /url\("(.+?)"\)/.exec(getComputedStyle(el).maskImage)?.[1] ?? '',
    );
    expect((await page.request.get(url)).headers()['content-type']).toMatch(/^image\//);
  }
});

test('every certificate shows its badge, which opens the same page as the link', async ({
  page,
}) => {
  await page.goto('/');
  const certificates = page
    .getByRole('region', { name: 'Education and credentials' })
    .getByRole('listitem')
    .filter({ has: page.getByRole('link', { name: /^Verify/ }) });
  await expect(certificates).toHaveCount(5);
  for (const certificate of await certificates.all()) {
    const badge = certificate.locator('img');
    await badge.scrollIntoViewIfNeeded();
    await expect(badge).not.toHaveJSProperty('naturalWidth', 0);
    const target = await badge.evaluate((img) => {
      const { x, y, width, height } = img.getBoundingClientRect();
      const hit = document.elementFromPoint(x + width / 2, y + height / 2);
      return hit?.closest('a')?.href;
    });
    const link = certificate.getByRole('link', { name: /^Verify/ });
    expect(target).toBe(await link.evaluate((el) => (el as HTMLAnchorElement).href));
  }
});

test.describe('at 320 px, the width of the smallest phones', () => {
  test.use({ viewport: { width: 320, height: 640 } });

  for (const path of ['/', '/de/']) {
    test(`${path} keeps the header and the email address readable`, async ({ page }) => {
      await page.goto(path);
      const parts = await page
        .getByRole('banner')
        .locator('> *')
        .evaluateAll((els) =>
          els.map((el) => {
            const { top, bottom, left, right } = el.getBoundingClientRect();
            return { top, bottom, left, right };
          }),
        );
      const overlap = parts.some((a, i) =>
        parts
          .slice(i + 1)
          .some(
            (b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom,
          ),
      );
      expect(overlap).toBe(false);

      // The address may break after the @, never inside the domain.
      const domainLines = await page
        .locator('#contact a[href^="mailto:"]')
        .first()
        .evaluate((link) => {
          const range = document.createRange();
          range.selectNode(link.lastChild ?? link);
          return range.getClientRects().length;
        });
      expect(domainLines).toBe(1);
    });
  }
});

test.describe('reduced motion', () => {
  test.use({ reducedMotion: 'reduce' });

  test('turns the trace animation off', async ({ page }) => {
    await page.goto('/');
    const animation = await page
      .locator('svg.trace-draw')
      .first()
      .evaluate((el) => getComputedStyle(el).animationName);
    expect(animation).toBe('none');
  });
});

test('placeholders are visibly labelled in preview builds', async ({ page }) => {
  test.skip(process.env.SITE_ENV === 'production', 'production builds contain no placeholders');
  // There may be none at the moment. The label itself is covered by a unit test.
  for (const route of routes) {
    await page.goto(route);
    const texts = await page.locator('[data-placeholder]').allTextContents();
    for (const text of texts) expect(text, route).toMatch(/^Placeholder/);
  }
});
