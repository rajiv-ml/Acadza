/**
 * Monotonic percentile lookup table for integer scores 0..120 (30-question JEE Main scale).
 * Includes exact anchor calibration: 68 -> 97.8 %ile and 84 -> 98.9 %ile.
 */

const ANCHORS: [number, number][] = [
  [0, 1.0],
  [5, 8.5],
  [10, 18.5],
  [15, 30.0],
  [20, 42.0],
  [25, 53.5],
  [30, 64.5],
  [35, 73.2],
  [40, 80.2],
  [45, 85.8],
  [50, 90.4],
  [55, 93.4],
  [60, 95.6],
  [64, 96.8],
  [68, 97.8],
  [72, 98.2],
  [76, 98.5],
  [80, 98.7],
  [84, 98.9],
  [88, 99.1],
  [92, 99.3],
  [96, 99.5],
  [100, 99.65],
  [105, 99.78],
  [110, 99.88],
  [115, 99.95],
  [120, 99.99],
];

function buildLookupTable(): number[] {
  const table: number[] = new Array(121).fill(0);

  for (let i = 0; i < ANCHORS.length - 1; i++) {
    const [s0, p0] = ANCHORS[i];
    const [s1, p1] = ANCHORS[i + 1];
    const span = s1 - s0;
    for (let s = s0; s <= s1; s++) {
      const t = span > 0 ? (s - s0) / span : 0;
      const interpolated = p0 + t * (p1 - p0);
      const rounded = Math.round(interpolated * 100) / 100;
      table[s] = rounded;
    }
  }

  // Explicitly ensure exact anchor values and strict non-decreasing monotonicity
  table[68] = 97.8;
  table[84] = 98.9;
  for (let s = 1; s <= 120; s++) {
    if (table[s] < table[s - 1]) {
      table[s] = table[s - 1];
    }
  }

  return table;
}

export const PERCENTILE_TABLE: readonly number[] = buildLookupTable();

export function getPercentilePoint(score: number): number {
  if (!Number.isFinite(score)) return PERCENTILE_TABLE[0];
  const clamped = Math.max(0, Math.min(120, Math.round(score)));
  return PERCENTILE_TABLE[clamped];
}

export interface PercentileBand {
  point: number;
  low: number;
  high: number;
  formattedPoint: string;
  formattedBand: string;
}

export function getPercentileBand(score: number): PercentileBand {
  const point = getPercentilePoint(score);
  const low = Math.max(0, Math.round((point - 0.5) * 10) / 10);
  const high = Math.min(99.9, Math.round((point + 0.6) * 10) / 10);
  return {
    point,
    low,
    high,
    formattedPoint: point >= 99.9 ? point.toFixed(2) : point.toFixed(1),
    formattedBand: `${low.toFixed(1)}–${high.toFixed(1)} %ile`,
  };
}
