/**
 * Statistical Engine for Topic 3.4 — Correlation
 * Pure, deterministic functions for Pearson, Spearman, Ranking, Covariance & Regression
 */

export interface PairedObservations {
  validX: number[];
  validY: number[];
}

export interface LinearRegressionResult {
  slope: number;
  intercept: number;
  r2: number;
}

export interface CorrelationMatrixResult {
  names: string[];
  matrix: (number | undefined)[][];
}

export interface CorrelationStrengthInfo {
  direction: 'positive' | 'negative' | 'zero' | 'undefined';
  strength: 'perfect' | 'strong' | 'moderate' | 'weak' | 'none' | 'undefined';
  label: string;
  description: string;
}

/**
 * Filter out invalid (NaN, Infinity, null, undefined) values pairwise
 */
export function pairedValidObservations(x: number[], y: number[]): PairedObservations {
  const validX: number[] = [];
  const validY: number[] = [];
  const len = Math.min(x.length, y.length);

  for (let i = 0; i < len; i++) {
    const valX = x[i];
    const valY = y[i];
    if (
      typeof valX === 'number' &&
      typeof valY === 'number' &&
      Number.isFinite(valX) &&
      Number.isFinite(valY) &&
      !Number.isNaN(valX) &&
      !Number.isNaN(valY)
    ) {
      validX.push(valX);
      validY.push(valY);
    }
  }

  return { validX, validY };
}

/**
 * Calculates arithmetic mean of an array of numbers
 */
export function mean(values: number[]): number {
  const valid = values.filter((v) => Number.isFinite(v) && !Number.isNaN(v));
  if (valid.length === 0) return 0;
  const sum = valid.reduce((acc, v) => acc + v, 0);
  return sum / valid.length;
}

/**
 * Calculates sample or population standard deviation
 */
export function standardDeviation(values: number[], sample: boolean = true): number {
  const valid = values.filter((v) => Number.isFinite(v) && !Number.isNaN(v));
  if (valid.length <= (sample ? 1 : 0)) return 0;
  const avg = mean(valid);
  const sumSq = valid.reduce((acc, v) => acc + Math.pow(v - avg, 2), 0);
  const denom = sample ? valid.length - 1 : valid.length;
  return Math.sqrt(sumSq / denom);
}

/**
 * Calculates Pearson Correlation Coefficient (r)
 * Returns undefined if n < 2 or either variable has zero variance (constant)
 */
export function pearsonCorrelation(x: number[], y: number[]): number | undefined {
  const { validX, validY } = pairedValidObservations(x, y);
  const n = validX.length;
  if (n < 2) return undefined;

  const meanX = mean(validX);
  const meanY = mean(validY);

  let sumProd = 0;
  let sumSqX = 0;
  let sumSqY = 0;

  for (let i = 0; i < n; i++) {
    const devX = validX[i] - meanX;
    const devY = validY[i] - meanY;
    sumProd += devX * devY;
    sumSqX += devX * devX;
    sumSqY += devY * devY;
  }

  // If variance is 0 in either variable, correlation is undefined
  if (sumSqX === 0 || sumSqY === 0) {
    return undefined;
  }

  const denom = Math.sqrt(sumSqX * sumSqY);
  if (denom === 0) {
    return undefined;
  }

  let r = sumProd / denom;

  // Floating point precision clamp to [-1, 1]
  if (r > 1) r = 1;
  if (r < -1) r = -1;

  // Round near-zero floating noise (-1e-15 => 0)
  if (Math.abs(r) < 1e-12) r = 0;

  return r;
}

/**
 * Rank values in ascending order with average rank tie-handling (mid-ranks).
 * 1-indexed.
 * Example: [10, 20, 20, 40] => [1, 2.5, 2.5, 4]
 */
export function rankValues(values: number[]): number[] {
  const indexed = values.map((val, idx) => ({ val, originalIdx: idx }));
  indexed.sort((a, b) => a.val - b.val);

  const ranks = new Array<number>(values.length);
  let i = 0;

  while (i < indexed.length) {
    let j = i;
    // Find all tied items
    while (j < indexed.length && Math.abs(indexed[j].val - indexed[i].val) < 1e-12) {
      j++;
    }
    // Mid-rank computation: average of (i + 1) to j
    // e.g. indices 1 and 2 (0-indexed) => positions 2 and 3 => avg is 2.5
    const avgRank = (i + 1 + j) / 2;
    for (let k = i; k < j; k++) {
      ranks[indexed[k].originalIdx] = avgRank;
    }
    i = j;
  }

  return ranks;
}

/**
 * Calculates Spearman's Rank Correlation Coefficient (rs or rho_s)
 * Works by converting values to mid-ranks and calculating Pearson correlation of ranks,
 * which rigorously accounts for tied observations.
 */
export function spearmanCorrelation(x: number[], y: number[]): number | undefined {
  const { validX, validY } = pairedValidObservations(x, y);
  const n = validX.length;
  if (n < 2) return undefined;

  const ranksX = rankValues(validX);
  const ranksY = rankValues(validY);

  return pearsonCorrelation(ranksX, ranksY);
}

/**
 * Shortcut formula for Spearman rank correlation with NO ties:
 * rs = 1 - (6 * sum(d_i^2)) / (n * (n^2 - 1))
 */
export function spearmanNoTiesFormula(ranksX: number[], ranksY: number[]): {
  rs: number;
  d: number[];
  dSquared: number[];
  sumDSquared: number;
  n: number;
} {
  const n = ranksX.length;
  const d: number[] = [];
  const dSquared: number[] = [];
  let sumDSquared = 0;

  for (let i = 0; i < n; i++) {
    const diff = ranksX[i] - ranksY[i];
    d.push(diff);
    const sq = diff * diff;
    dSquared.push(sq);
    sumDSquared += sq;
  }

  if (n <= 1) {
    return { rs: 0, d, dSquared, sumDSquared, n };
  }

  const denom = n * (n * n - 1);
  const rs = 1 - (6 * sumDSquared) / denom;

  return { rs, d, dSquared, sumDSquared, n };
}

/**
 * Computes least-squares linear regression line: y = slope * x + intercept
 */
export function linearRegressionLine(x: number[], y: number[]): LinearRegressionResult | undefined {
  const { validX, validY } = pairedValidObservations(x, y);
  const n = validX.length;
  if (n < 2) return undefined;

  const meanX = mean(validX);
  const meanY = mean(validY);

  let num = 0;
  let den = 0;

  for (let i = 0; i < n; i++) {
    const devX = validX[i] - meanX;
    const devY = validY[i] - meanY;
    num += devX * devY;
    den += devX * devX;
  }

  if (den === 0) {
    return undefined; // Vertical line (constant X)
  }

  const slope = num / den;
  const intercept = meanY - slope * meanX;

  const r = pearsonCorrelation(validX, validY);
  const r2 = r !== undefined ? r * r : 0;

  return { slope, intercept, r2 };
}

/**
 * Generates pairwise correlation matrix for multiple numeric columns
 */
export function correlationMatrix(
  cols: { name: string; values: number[] }[],
  method: 'pearson' | 'spearman' = 'pearson'
): CorrelationMatrixResult {
  const names = cols.map((c) => c.name);
  const k = cols.length;
  const matrix: (number | undefined)[][] = [];

  for (let i = 0; i < k; i++) {
    matrix[i] = [];
    for (let j = 0; j < k; j++) {
      if (i === j) {
        // Diagonal: if column has zero variance or < 2 items, undefined; else 1
        const valid = cols[i].values.filter((v) => Number.isFinite(v) && !Number.isNaN(v));
        const std = standardDeviation(valid);
        matrix[i][j] = std === 0 || valid.length < 2 ? undefined : 1.0;
      } else if (j < i) {
        // Symmetry
        matrix[i][j] = matrix[j][i];
      } else {
        const x = cols[i].values;
        const y = cols[j].values;
        const r = method === 'pearson' ? pearsonCorrelation(x, y) : spearmanCorrelation(x, y);
        matrix[i][j] = r;
      }
    }
  }

  return { names, matrix };
}

/**
 * Provides educational label and strength interpretation for correlation coefficient r
 */
export function correlationStrengthLabel(r: number | undefined): CorrelationStrengthInfo {
  if (r === undefined || Number.isNaN(r)) {
    return {
      direction: 'undefined',
      strength: 'undefined',
      label: 'Undefined',
      description: 'Correlation is undefined (zero variance or insufficient non-constant data points).',
    };
  }

  const absR = Math.abs(r);
  let direction: 'positive' | 'negative' | 'zero' = 'zero';
  if (r > 1e-4) direction = 'positive';
  else if (r < -1e-4) direction = 'negative';

  let strength: 'perfect' | 'strong' | 'moderate' | 'weak' | 'none' = 'none';

  if (Math.abs(absR - 1) < 1e-4) {
    strength = 'perfect';
  } else if (absR >= 0.7) {
    strength = 'strong';
  } else if (absR >= 0.4) {
    strength = 'moderate';
  } else if (absR >= 0.1) {
    strength = 'weak';
  } else {
    strength = 'none';
  }

  let label = '';
  let description = '';

  if (strength === 'perfect') {
    label = direction === 'positive' ? 'Perfect Positive Linear' : 'Perfect Negative Linear';
    description =
      direction === 'positive'
        ? 'Points fall precisely on an upward-sloping straight line (r = +1.0).'
        : 'Points fall precisely on a downward-sloping straight line (r = -1.0).';
  } else if (strength === 'strong') {
    label = direction === 'positive' ? 'Strong Positive Linear' : 'Strong Negative Linear';
    description =
      direction === 'positive'
        ? 'Points cluster closely along an upward linear trend.'
        : 'Points cluster closely along a downward linear trend.';
  } else if (strength === 'moderate') {
    label = direction === 'positive' ? 'Moderate Positive Linear' : 'Moderate Negative Linear';
    description =
      direction === 'positive'
        ? 'Visible upward linear tendency with noticeable scatter.'
        : 'Visible downward linear tendency with noticeable scatter.';
  } else if (strength === 'weak') {
    label = direction === 'positive' ? 'Weak Positive Linear' : 'Weak Negative Linear';
    description = 'Subtle linear trend obscured by wide dispersion.';
  } else {
    label = 'Near-Zero / No Linear Association';
    description = 'No apparent linear association detected (points scattered randomly or nonlinear).';
  }

  return { direction, strength, label, description };
}
