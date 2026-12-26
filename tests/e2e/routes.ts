import { readFileSync } from 'node:fs';
import path from 'node:path';

const SITE = 'https://tarekhammami.com';

/** Every page of the build, from the exported sitemap. */
export const routes: string[] = [
  ...readFileSync(path.join(process.cwd(), 'out', 'sitemap.xml'), 'utf8').matchAll(
    /<loc>([^<]+)<\/loc>/g,
  ),
].map((match) => (match[1] ?? '').replace(SITE, ''));

export const langOf = (route: string) =>
  route === '/de/' || route.startsWith('/de/') ? 'de' : 'en';
