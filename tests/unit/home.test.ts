import { describe, expect, it } from 'vitest';
import { home } from '@/content/home';

/** Every MM/YYYY or YYYY in a value, without the words around it ("to", "bis", "seit"). */
const dates = (value: unknown) => JSON.stringify(value).match(/(?:\d{2}\/)?\b\d{4}\b/g) ?? [];

describe('home content', () => {
  it('shows the same dates in both languages', () => {
    const { en, de } = home;
    expect(de.experience.map(dates)).toEqual(en.experience.map(dates));
    expect(de.volunteering.map(dates)).toEqual(en.volunteering.map(dates));
    expect(dates(de.facts)).toEqual(dates(en.facts));
  });
});
