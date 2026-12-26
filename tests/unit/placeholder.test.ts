import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';

async function loadPlaceholder(env: 'preview' | 'production') {
  vi.resetModules();
  vi.stubEnv('SITE_ENV', env);
  return import('@/components/placeholder');
}

afterEach(() => {
  vi.unstubAllEnvs();
});

describe('<Placeholder>', () => {
  it('is visibly labelled in preview builds', async () => {
    const { Placeholder } = await loadPlaceholder('preview');
    const html = renderToStaticMarkup(createElement(Placeholder, { label: 'availability' }));
    expect(html).toContain('data-placeholder');
    expect(html).toContain('Placeholder: availability');
  });

  it('fails the production build', async () => {
    const { Placeholder, Fact } = await loadPlaceholder('production');
    expect(() =>
      renderToStaticMarkup(createElement(Placeholder, { label: 'availability' })),
    ).toThrow(/production/);
    expect(() =>
      renderToStaticMarkup(createElement(Fact, { value: { placeholder: 'x' } })),
    ).toThrow(/production/);
    expect(renderToStaticMarkup(createElement(Fact, { value: 'Berlin' }))).toBe('Berlin');
  });
});
