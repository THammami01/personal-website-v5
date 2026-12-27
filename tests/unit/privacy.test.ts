import { readFileSync } from 'node:fs';
import { expect, test } from 'vitest';

const facts = (locale: 'en' | 'de') => {
  const text = readFileSync(`content/privacy/${locale}.mdx`, 'utf8');
  return {
    sections: text.match(/^## /gm)?.length,
    links: text.match(/\((?:https|mailto):[^)]+\)/g),
    dates: text.match(/\d{2}\.\d{2}\.\d{4}/g),
  };
};

test('the privacy policy has the same sections, links and date in both languages', () => {
  expect(facts('de')).toEqual(facts('en'));
});
