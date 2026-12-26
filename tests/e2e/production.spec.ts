import { readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { expect, test } from '@playwright/test';

// CLAUDE.md hard rule 2: nothing unfinished reaches a public page. Runs on production builds only.
test.skip(
  process.env.SITE_ENV !== 'production',
  'only for production builds (SITE_ENV=production)',
);

const files = (dir: string): string[] =>
  readdirSync(dir).flatMap((name) => {
    const full = path.join(dir, name);
    return statSync(full).isDirectory() ? files(full) : [full];
  });

test('no placeholder, TODO or lorem in the exported pages', () => {
  const offenders = files(path.join(process.cwd(), 'out'))
    .filter((file) => /\.(html|txt|xml)$/.test(file))
    .filter((file) => /data-placeholder|Placeholder:|TODO|lorem/i.test(readFileSync(file, 'utf8')))
    .map((file) => path.relative(process.cwd(), file));
  expect(offenders).toEqual([]);
});
