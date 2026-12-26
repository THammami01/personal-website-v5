import { describe, expect, it } from 'vitest';
import { home } from '@/content/home';

/** Every MM/YYYY in a value, without the words around it ("to", "bis", "seit"). */
const dates = (value: unknown) => JSON.stringify(value).match(/\d{2}\/\d{4}/g) ?? [];

describe('home content', () => {
  it('shows the same dates in both languages', () => {
    const { en, de } = home;
    expect(de.experience.map(dates)).toEqual(en.experience.map(dates));
    expect(dates(de.facts)).toEqual(dates(en.facts));
  });
});
