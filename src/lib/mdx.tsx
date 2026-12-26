import { evaluate } from '@mdx-js/mdx';
import type { MDXComponents } from 'mdx/types';
import * as runtime from 'react/jsx-runtime';

/** Compiles and renders MDX at build time. Nothing of the compiler ships to the browser. */
export async function renderMdx(source: string, components: MDXComponents) {
  const { default: Content } = await evaluate(source, { ...runtime, baseUrl: import.meta.url });
  return <Content components={components} />;
}
