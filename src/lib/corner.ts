/**
 * One corner, driven two ways, for "How I work". Simulated like the lap in trace.ts, with a made-up
 * car: whoever brakes early is back on the throttle early, and stays faster down the straight.
 */

const DS = 3; // metres per sample
const LENGTH = 1350; // metres shown
const VTOP = 330 / 3.6; // top speed in m/s
const ENTRY = 288; // km/h
const RANGE: readonly [number, number] = [38, 325]; // km/h shown on the y axis

const accel = (v: number) => 9.2 * (1 - (v / VTOP) ** 2.2);
const brake = (v: number) => 8 + 9 * (v / VTOP) ** 2;

interface Drive {
  /** Slowest point, as a fraction of the length. */
  apex: number;
  /** Speed there in km/h. */
  slowest: number;
  /** Half length of the slowest part in metres. */
  half: number;
  /** How much of the engine's power reaches the road on the way out. */
  traction: number;
}

/** Where the four steps stand: the left edges of four columns with a gutter between them. */
const STEP = 0.2546;

const early: Drive = { apex: STEP, slowest: 84, half: 24, traction: 1 };
const late: Drive = { apex: 0.425, slowest: 50, half: 78, traction: 0.62 };
/** The same way in, and more power on the way out. */
const earlyWithAi: Drive = { ...early, traction: 1.9 };

function simulate({ apex, slowest, half, traction }: Drive): number[] {
  const n = Math.round(LENGTH / DS) + 1;
  const speeds = Array.from({ length: n }, (_, i) => {
    const d = i * DS - apex * LENGTH;
    return Math.abs(d) <= half ? (slowest + 8 * (d / half) ** 2) / 3.6 : VTOP;
  });
  speeds[0] = ENTRY / 3.6;
  for (let i = 1; i < n; i++) {
    const before = speeds[i - 1] ?? 0;
    const power = i * DS > apex * LENGTH ? traction : 1;
    const reached = Math.sqrt(before ** 2 + 2 * accel(before) * power * DS);
    speeds[i] = Math.min(speeds[i] ?? 0, reached);
  }
  for (let i = n - 2; i >= 0; i--) {
    const after = speeds[i + 1] ?? 0;
    speeds[i] = Math.min(speeds[i] ?? 0, Math.sqrt(after ** 2 + 2 * brake(after) * DS));
  }
  return smooth(smooth(speeds)).map((v) => v * 3.6);
}

/** Average of the neighbours: rounds off the moments of braking and of pressing the throttle. */
function smooth(values: readonly number[]): number[] {
  return values.map((_, i) => {
    const near = Math.min(5, i, values.length - 1 - i);
    const window = values.slice(i - near, i + near + 1);
    return window.reduce((sum, value) => sum + value, 0) / window.length;
  });
}

const [lowest, highest] = RANGE;
const y = (speed: number) => 100 * (1 - (speed - lowest) / (highest - lowest));

/** Path data in a 1000 x 100 box, from a fraction of the length on. Every third sample is enough. */
function toPath(speeds: readonly number[], from = 0): string {
  const last = speeds.length - 1;
  const first = Math.round(from * last);
  return speeds
    .flatMap((speed, i) =>
      i >= first && ((i - first) % 3 === 0 || i === last)
        ? [`${((i / last) * 1000).toFixed(1)} ${y(speed).toFixed(1)}`]
        : [],
    )
    .map((point, i) => `${i === 0 ? 'M' : 'L'}${point}`)
    .join('');
}

const earlySpeeds = simulate(early);

export const corner = {
  early: toPath(earlySpeeds),
  late: toPath(simulate(late)),
  /** Only the way out: up to the slowest point it is the same line. */
  withAi: toPath(simulate(earlyWithAi), STEP),
};

/** Height of the early braker's line at each step, in percent from the top. */
export const stepHeights: readonly number[] = [0, 1, 2, 3].map((step) =>
  y(earlySpeeds[Math.round(step * STEP * (earlySpeeds.length - 1))] ?? 0),
);
