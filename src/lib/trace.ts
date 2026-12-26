/**
 * The signature motif: a speed trace from a made-up lap.
 * Simulated, not recorded: corners cap the speed, a forward pass applies
 * traction-limited acceleration, a backward pass applies braking. Track, car and
 * every number are invented. Rendered at build time; every trace is decorative.
 */

const DS = 5; // metres per sample
const LAP = 5400; // lap length in metres
const VTOP = 330 / 3.6; // top speed in m/s
const RANGE: readonly [number, number] = [40, 340]; // km/h shown on the y axis

// [apex distance in m, minimum speed in km/h, half length of the corner in m]
const CORNERS: readonly (readonly [number, number, number])[] = [
  [640, 92, 35],
  [905, 150, 28],
  [1460, 214, 45],
  [1800, 118, 30],
  [2240, 72, 22],
  [3080, 258, 70],
  [3470, 134, 30],
  [3655, 108, 22],
  [4290, 176, 45],
  [4880, 86, 28],
];

const accel = (v: number) => 9.2 * (1 - (v / VTOP) ** 2.2);
const brake = (v: number) => 16 + 18 * (v / VTOP) ** 2;

function seeded(seed: number) {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const at = (values: readonly number[], i: number) => values[i] ?? 0;

function simulateSpeed(): number[] {
  const n = LAP / DS;
  const v = new Array<number>(n).fill(VTOP);
  for (const [apex, vmin, half] of CORNERS) {
    for (let i = 0; i < n; i++) {
      let d = i * DS - apex;
      if (d > LAP / 2) d -= LAP;
      else if (d < -LAP / 2) d += LAP;
      if (Math.abs(d) <= half) v[i] = Math.min(at(v, i), (vmin + 12 * (d / half) ** 2) / 3.6);
    }
  }
  // Two laps per pass so the start/finish line settles.
  for (let k = 1; k < 2 * n; k++) {
    const i = k % n;
    const j = (k - 1) % n;
    v[i] = Math.min(at(v, i), Math.sqrt(at(v, j) ** 2 + 2 * accel(at(v, j)) * DS));
  }
  for (let k = 2 * n - 2; k >= 0; k--) {
    const i = k % n;
    const j = (k + 1) % n;
    v[i] = Math.min(at(v, i), Math.sqrt(at(v, j) ** 2 + 2 * brake(at(v, j)) * DS));
  }
  const noise = seeded(7);
  return v.map((mps) => mps * 3.6 + (noise() - 0.5) * 0.8);
}

export const speed: readonly number[] = simulateSpeed();

export interface TraceOptions {
  /** Start of the section, as a fraction of the lap. */
  from?: number;
  /** End of the section. Above 1 it runs on into the next lap: the lap is a closed loop. */
  to?: number;
  /** Height of the viewBox; the width is always 1000. */
  height?: number;
  pad?: number;
  /** Draw every nth sample only: enough for small traces, and a shorter path. */
  step?: number;
}

/** SVG path data for a section of the lap, in a 1000 x height box. */
export function tracePath({
  from = 0,
  to = 1,
  height = 100,
  pad = 4,
  step = 1,
}: TraceOptions = {}): string {
  const [lo, hi] = RANGE;
  const last = speed.length - 1;
  const i0 = Math.round(from * last);
  const i1 = Math.round(to * last);
  const span = Math.max(1, i1 - i0);
  const inner = height - 2 * pad;
  const parts: string[] = [];
  for (let i = i0; i <= i1; i += step) {
    const x = ((i - i0) / span) * 1000;
    const y = pad + (1 - (at(speed, i % speed.length) - lo) / (hi - lo)) * inner;
    parts.push(`${i === i0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(2)}`);
  }
  return parts.join('');
}
