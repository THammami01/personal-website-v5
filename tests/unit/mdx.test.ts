import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test } from 'vitest';
import { mdxComponents } from '@/components/case-study/mdx-components';
import { renderMdx } from '@/lib/mdx';

test('links in a case study show the arrow only if they leave the site', async () => {
  const source = '[Next.js](https://nextjs.org) and [the CV](/de/cv/)';
  const html = renderToStaticMarkup(await renderMdx(source, mdxComponents('de')));
  const [external, internal] = html.match(/<a .*?<\/a>/g) ?? [];
  expect(external).toContain('<svg');
  expect(external).toContain('(externer Link)');
  expect(internal).toBe('<a href="/de/cv/">the CV</a>');
});
