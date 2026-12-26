import { describe, expect, it } from 'vitest';
import { speed, tracePath } from '@/lib/trace';

describe('trace', () => {
  it('is the same on every build', () => {
    expect(tracePath({ height: 64 })).toBe(tracePath({ height: 64 }));
  });

  it('stays inside its box', () => {
    const ys = [...tracePath({ height: 100, pad: 4 }).matchAll(/[ML][\d.]+ ([\d.]+)/g)].map((m) =>
      Number(m[1]),
    );
    expect(Math.min(...ys)).toBeGreaterThanOrEqual(4);
    expect(Math.max(...ys)).toBeLessThanOrEqual(96);
  });

  it('covers the requested section of the lap from x = 0 to 1000', () => {
    const d = tracePath({ from: 0.2, to: 0.4 });
    expect(d.startsWith('M0.0 ')).toBe(true);
    expect(d).toMatch(/L1000\.0 [\d.]+$/);
  });

  it('runs on into the next lap', () => {
    const ys = (d: string) => [...d.matchAll(/ ([\d.]+)/g)].map((m) => m[1]);
    const wrapped = ys(tracePath({ from: 0.5, to: 1.5 }));
    expect(wrapped).toHaveLength(speed.length);
    // The second half continues with the start of the lap.
    expect(wrapped[speed.length / 2]).toBe(ys(tracePath())[0]);
  });

  it('draws every nth sample only', () => {
    const points = (step: number) => tracePath({ step }).split('L').length;
    expect(points(2)).toBe(Math.ceil(points(1) / 2));
  });

  it('simulates a plausible lap', () => {
    expect(Math.min(...speed)).toBeGreaterThan(60);
    expect(Math.max(...speed)).toBeLessThan(335);
  });
});
