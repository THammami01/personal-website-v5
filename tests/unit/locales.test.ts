import { describe, expect, it } from 'vitest';
import { otherLocale, pathOf } from '@/i18n/locales';

describe('pathOf', () => {
  it('maps every route to its English and German path', () => {
    expect(pathOf('en', { page: 'home' })).toBe('/');
    expect(pathOf('de', { page: 'home' })).toBe('/de/');
    expect(pathOf('en', { page: 'privacy' })).toBe('/privacy/');
    expect(pathOf('de', { page: 'privacy' })).toBe('/de/datenschutz/');
    expect(pathOf('de', { page: 'cv' })).toBe('/de/cv/');
    expect(pathOf('de', { page: 'work', slug: 'x' })).toBe('/de/work/x/');
  });

  it('switches language', () => {
    expect(otherLocale('en')).toBe('de');
    expect(otherLocale('de')).toBe('en');
  });
});
