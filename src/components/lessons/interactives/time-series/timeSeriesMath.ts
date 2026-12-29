// Pure, self-contained math utilities for Module 4: Time Series and Trend Analysis

export interface SeriesPoint {
  label: string;
  value: number;
}

export interface DecompositionResult {
  observed: number[];
  trend: (number | null)[];
  seasonal: number[];
  residual: (number | null)[];
  seasonalIndices: number[];
  trendStrength: number;
  seasonalStrength: number;
}

export interface HoltResult {
  fitted: number[];
  levels: number[];
  trends: number[];
  forecasts: number[];
  rmse: number;
  mae: number;
  mape: number;
}

export function mean(values: number[]): number {
  if (values.length === 0) return 0;
  return values.reduce((acc, v) => acc + v, 0) / values.length;
}

export function variance(values: number[], sample = true): number {
  if (values.length < (sample ? 2 : 1)) return 0;
  const mu = mean(values);
  const sumSq = values.reduce((acc, v) => acc + (v - mu) ** 2, 0);
  return sumSq / (sample ? values.length - 1 : values.length);
}

export function stdDev(values: number[], sample = true): number {
  return Math.sqrt(Math.max(0, variance(values, sample)));
}

export function computeSMA(values: number[], windowSize: number): (number | null)[] {
  const k = Math.max(1, Math.min(Math.floor(windowSize), values.length));
  const result: (number | null)[] = new Array(values.length).fill(null);
  let rollingSum = 0;
  for (let i = 0; i < values.length; i++) {
    rollingSum += values[i];
    if (i >= k) {
      rollingSum -= values[i - k];
    }
    if (i >= k - 1) {
      result[i] = rollingSum / k;
    }
  }
  return result;
}

export function computeCenteredMA(values: number[], windowSize: number): (number | null)[] {
  const m = Math.max(2, Math.floor(windowSize));
  const n = values.length;
  const result: (number | null)[] = new Array(n).fill(null);
  if (m > n) return result;

  if (m % 2 === 1) {
    const half = Math.floor(m / 2);
    for (let i = half; i < n - half; i++) {
      let sum = 0;
      for (let j = i - half; j <= i + half; j++) {
        sum += values[j];
      }
      result[i] = sum / m;
    }
  } else {
    // 2 x m centered moving average for even seasonal periods
    const half = m / 2;
    const rawMA: (number | null)[] = new Array(n).fill(null);
    for (let i = 0; i <= n - m; i++) {
      let sum = 0;
      for (let j = i; j < i + m; j++) sum += values[j];
      rawMA[i] = sum / m;
    }
    for (let i = half; i < n - half; i++) {
      const a = rawMA[i - half];
      const b = rawMA[i - half + 1];
      if (a !== null && b !== null) {
        result[i] = (a + b) / 2;
      }
    }
  }
  return result;
}

export function computeEMA(values: number[], alpha: number): number[] {
  if (values.length === 0) return [];
  const a = Math.max(0.01, Math.min(0.99, alpha));
  const result: number[] = [values[0]];
  for (let i = 1; i < values.length; i++) {
    result.push(a * values[i] + (1 - a) * result[i - 1]);
  }
  return result;
}

export function computeRollingStd(values: number[], windowSize: number): (number | null)[] {
  const k = Math.max(2, Math.min(Math.floor(windowSize), values.length));
  const result: (number | null)[] = new Array(values.length).fill(null);
  for (let i = k - 1; i < values.length; i++) {
    result[i] = stdDev(values.slice(i - k + 1, i + 1), true);
  }
  return result;
}

export function differenceSeries(values: number[], order = 1): number[] {
  let current = [...values];
  for (let d = 0; d < order; d++) {
    if (current.length <= 1) return [];
    const next: number[] = [];
    for (let i = 1; i < current.length; i++) {
      next.push(current[i] - current[i - 1]);
    }
    current = next;
  }
  return current;
}

export function computeErrorMetrics(actual: number[], predicted: (number | null)[]): {
  rmse: number;
  mae: number;
  mape: number;
  count: number;
} {
  let sqErr = 0;
  let absErr = 0;
  let pctErr = 0;
  let count = 0;
  let pctCount = 0;

  for (let i = 0; i < actual.length; i++) {
    const p = predicted[i];
    if (p === null || p === undefined || Number.isNaN(p)) continue;
    const err = actual[i] - p;
    sqErr += err * err;
    absErr += Math.abs(err);
    count++;
    if (Math.abs(actual[i]) > 1e-6) {
      pctErr += Math.abs(err / actual[i]);
      pctCount++;
    }
  }
  if (count === 0) return { rmse: 0, mae: 0, mape: 0, count: 0 };
  return {
    rmse: Math.sqrt(sqErr / count),
    mae: absErr / count,
    mape: pctCount > 0 ? (pctErr / pctCount) * 100 : 0,
    count,
  };
}

export function computeSES(values: number[], alpha: number, horizon: number): HoltResult {
  if (values.length === 0) {
    return { fitted: [], levels: [], trends: [], forecasts: [], rmse: 0, mae: 0, mape: 0 };
  }
  const a = Math.max(0.01, Math.min(0.99, alpha));
  const levels: number[] = [values[0]];
  const fitted: number[] = [values[0]];
  const trends: number[] = values.map(() => 0);

  for (let i = 1; i < values.length; i++) {
    // One-step-ahead forecast for time i is the previous level
    fitted.push(levels[i - 1]);
    levels.push(a * values[i] + (1 - a) * levels[i - 1]);
  }
  const lastLevel = levels[levels.length - 1];
  const forecasts = Array.from({ length: horizon }, () => lastLevel);
  // Evaluate error from index 1 onward (since index 0 is initialization)
  const metrics = computeErrorMetrics(values.slice(1), fitted.slice(1));
  return { fitted, levels, trends, forecasts, rmse: metrics.rmse, mae: metrics.mae, mape: metrics.mape };
}

export function computeHoltLinear(
  values: number[],
  alpha: number,
  beta: number,
  horizon: number
): HoltResult {
  if (values.length < 2) {
    return computeSES(values, alpha, horizon);
  }
  const a = Math.max(0.01, Math.min(0.99, alpha));
  const b = Math.max(0.01, Math.min(0.99, beta));

  const levels: number[] = [values[0]];
  const trends: number[] = [values[1] - values[0]];
  const fitted: number[] = [values[0]];

  for (let i = 1; i < values.length; i++) {
    const prevL = levels[i - 1];
    const prevT = trends[i - 1];
    const forecast = prevL + prevT;
    fitted.push(forecast);
    const currL = a * values[i] + (1 - a) * forecast;
    const currT = b * (currL - prevL) + (1 - b) * prevT;
    levels.push(currL);
    trends.push(currT);
  }

  const lastL = levels[levels.length - 1];
  const lastT = trends[trends.length - 1];
  const forecasts = Array.from({ length: horizon }, (_, h) => lastL + (h + 1) * lastT);
  const metrics = computeErrorMetrics(values.slice(1), fitted.slice(1));
  return { fitted, levels, trends, forecasts, rmse: metrics.rmse, mae: metrics.mae, mape: metrics.mape };
}

export function computeClassicalDecomposition(
  values: number[],
  period: number,
  model: 'additive' | 'multiplicative'
): DecompositionResult {
  const n = values.length;
  const m = Math.max(2, Math.min(Math.floor(period), Math.floor(n / 2)));
  const trend = computeCenteredMA(values, m);

  // Detrended values grouped by seasonal position
  const buckets: number[][] = Array.from({ length: m }, () => []);
  for (let i = 0; i < n; i++) {
    const t = trend[i];
    if (t === null) continue;
    if (model === 'additive') {
      buckets[i % m].push(values[i] - t);
    } else if (Math.abs(t) > 1e-6) {
      buckets[i % m].push(values[i] / t);
    }
  }

  const rawIndices = buckets.map((b) => (b.length > 0 ? mean(b) : model === 'additive' ? 0 : 1));
  let seasonalIndices: number[];
  if (model === 'additive') {
    const idxMean = mean(rawIndices);
    seasonalIndices = rawIndices.map((v) => v - idxMean);
  } else {
    const idxMean = mean(rawIndices);
    seasonalIndices = Math.abs(idxMean) > 1e-6 ? rawIndices.map((v) => v / idxMean) : rawIndices.map(() => 1);
  }

  const seasonal = values.map((_, i) => seasonalIndices[i % m]);
  const residual: (number | null)[] = values.map((y, i) => {
    const t = trend[i];
    if (t === null) return null;
    if (model === 'additive') return y - t - seasonal[i];
    return Math.abs(t * seasonal[i]) > 1e-6 ? y / (t * seasonal[i]) : null;
  });

  // Hyndman-Athanasopoulos strength indices
  const validPairs = residual
    .map((r, i) => ({ r, s: seasonal[i], t: trend[i] }))
    .filter((p): p is { r: number; s: number; t: number } => p.r !== null && p.t !== null);

  let trendStrength = 0;
  let seasonalStrength = 0;
  if (validPairs.length >= 2) {
    const resVals = validPairs.map((p) => (model === 'additive' ? p.r : p.r - 1));
    const varR = variance(resVals, true);
    const detrendedVals = validPairs.map((p) => (model === 'additive' ? p.s + p.r : p.s * p.r - 1));
    const deseasonalVals = validPairs.map((p) => (model === 'additive' ? p.t + p.r : p.t * p.r));
    const varSR = variance(detrendedVals, true);
    const varTR = variance(deseasonalVals, true);
    seasonalStrength = varSR > 1e-9 ? Math.max(0, 1 - varR / varSR) : 0;
    trendStrength = varTR > 1e-9 ? Math.max(0, 1 - varR / varTR) : 0;
  }

  return { observed: values, trend, seasonal, residual, seasonalIndices, trendStrength, seasonalStrength };
}

export function computeACF(values: number[], maxLag: number): number[] {
  const n = values.length;
  const kMax = Math.max(1, Math.min(maxLag, n - 2));
  const mu = mean(values);
  const denom = values.reduce((acc, v) => acc + (v - mu) ** 2, 0);
  const acf: number[] = [1];

  if (denom < 1e-12) {
    return acf.concat(new Array(kMax).fill(0));
  }

  for (let k = 1; k <= kMax; k++) {
    let num = 0;
    for (let t = k; t < n; t++) {
      num += (values[t] - mu) * (values[t - k] - mu);
    }
    acf.push(Math.max(-1, Math.min(1, num / denom)));
  }
  return acf;
}

// Partial Autocorrelation Function via Durbin-Levinson recursion
export function computePACF(acf: number[]): number[] {
  const kMax = acf.length - 1;
  const pacf: number[] = [1];
  if (kMax < 1) return pacf;

  // phi[k][j] holds AR(k) coefficient j (1-indexed)
  const phi: number[][] = Array.from({ length: kMax + 1 }, () => new Array(kMax + 1).fill(0));
  phi[1][1] = acf[1];
  pacf.push(acf[1]);

  let v = 1 - acf[1] * acf[1];
  for (let k = 2; k <= kMax; k++) {
    if (Math.abs(v) < 1e-9) {
      pacf.push(0);
      continue;
    }
    let sum = 0;
    for (let j = 1; j < k; j++) {
      sum += phi[k - 1][j] * acf[k - j];
    }
    const nextPhi = Math.max(-0.99, Math.min(0.99, (acf[k] - sum) / v));
    phi[k][k] = nextPhi;
    for (let j = 1; j < k; j++) {
      phi[k][j] = phi[k - 1][j] - nextPhi * phi[k - 1][k - j];
    }
    v = v * (1 - nextPhi * nextPhi);
    pacf.push(nextPhi);
  }
  return pacf;
}

export function scaleLinear(
  value: number,
  domainMin: number,
  domainMax: number,
  rangeMin: number,
  rangeMax: number
): number {
  if (Math.abs(domainMax - domainMin) < 1e-9) return (rangeMin + rangeMax) / 2;
  return rangeMin + ((value - domainMin) / (domainMax - domainMin)) * (rangeMax - rangeMin);
}

export function seededNoise(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return (x - Math.floor(x)) * 2 - 1;
}

export function buildPolylinePath(points: { x: number; y: number | null }[]): string {
  let d = '';
  let penDown = false;
  for (const pt of points) {
    if (pt.y === null || Number.isNaN(pt.y)) {
      penDown = false;
      continue;
    }
    d += penDown ? ` L ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}` : `M ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`;
    penDown = true;
  }
  return d;
}
