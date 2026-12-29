'use client';

import React, { useState } from 'react';
import { Tag } from '@carbon/react';

type DistKind = 'binomial' | 'poisson' | 'normal' | 'exponential';

/** Lanczos approximation of ln Gamma(x), for binomial coefficients. */
function logGamma(x: number): number {
  const c = [
    0.9999999999998099, 676.5203681218851, -1259.1392167224028,
    771.3234287776531, -176.6150291621406, 12.507343278686905,
    -0.13857109526572012, 9.984369578019572e-6, 1.5056327351493116e-7,
  ];
  if (x < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * x)) - logGamma(1 - x);
  const z = x - 1;
  let a = c[0];
  for (let i = 1; i < c.length; i++) a += c[i] / (z + i);
  const t = z + c.length - 1.5;
  return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(a);
}

function binomialPmf(k: number, n: number, p: number): number {
  if (k < 0 || k > n) return 0;
  const logComb = logGamma(n + 1) - logGamma(k + 1) - logGamma(n - k + 1);
  return Math.exp(logComb + k * Math.log(p) + (n - k) * Math.log(1 - p));
}

function poissonPmf(k: number, lambda: number): number {
  return Math.exp(-lambda + k * Math.log(lambda) - logGamma(k + 1));
}

/** Standard normal CDF via the Abramowitz-Stegun erf approximation. */
function normalCdf(z: number): number {
  const sign = z < 0 ? -1 : 1;
  const x = Math.abs(z) / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * x);
  const y =
    1 -
    (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t +
      0.254829592) *
      t *
      Math.exp(-x * x));
  return 0.5 * (1 + sign * y);
}

function normalPdf(x: number, mu: number, sigma: number): number {
  const z = (x - mu) / sigma;
  return Math.exp(-0.5 * z * z) / (sigma * Math.sqrt(2 * Math.PI));
}

const sliderRow: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '4px',
  fontSize: '0.8125rem',
  color: 'var(--ds-text-primary)',
};

export function ProbabilityDistributionLab() {
  const [kind, setKind] = useState<DistKind>('binomial');
  const [n, setN] = useState(10);
  const [p, setP] = useState(0.3);
  const [lambda, setLambda] = useState(4);
  const [mu, setMu] = useState(70);
  const [sigma, setSigma] = useState(10);
  const [rate, setRate] = useState(0.5); // exponential lambda
  const [k, setK] = useState(3); // discrete threshold: P(X <= k)
  const [threshold, setThreshold] = useState(85); // continuous threshold

  const svgW = 640;
  const svgH = 240;
  const pad = { top: 20, right: 20, bottom: 36, left: 20 };
  const plotW = svgW - pad.left - pad.right;
  const plotH = svgH - pad.top - pad.bottom;
  const baseY = pad.top + plotH;

  let mean = 0;
  let variance = 0;
  let probLabel = '';
  let probability = 0;
  let story = '';
  let chart: React.ReactNode = null;

  if (kind === 'binomial' || kind === 'poisson') {
    const maxK =
      kind === 'binomial' ? n : Math.min(30, Math.ceil(lambda + 4 * Math.sqrt(lambda)) + 2);
    const pmf = (i: number) =>
      kind === 'binomial' ? binomialPmf(i, n, p) : poissonPmf(i, lambda);
    const bars = Array.from({ length: maxK + 1 }, (_, i) => ({ i, prob: pmf(i) }));
    const maxProb = Math.max(...bars.map((b) => b.prob), 0.01);
    const kk = Math.min(k, maxK);
    probability = bars.filter((b) => b.i <= kk).reduce((s, b) => s + b.prob, 0);
    probLabel = `P(X <= ${kk})`;
    mean = kind === 'binomial' ? n * p : lambda;
    variance = kind === 'binomial' ? n * p * (1 - p) : lambda;
    story =
      kind === 'binomial'
        ? `Successes in n = ${n} fixed trials, each with p = ${p.toFixed(2)}. Bar heights are probabilities (PMF) and sum to 1.`
        : `Events in a fixed interval at average rate lambda = ${lambda.toFixed(1)}. No fixed number of trials, no maximum count. Mean = variance = lambda.`;
    const slot = plotW / bars.length;
    chart = (
      <g>
        {bars.map((b) => {
          const h = (b.prob / maxProb) * plotH;
          return (
            <g key={b.i}>
              <rect
                x={pad.left + b.i * slot + slot * 0.15}
                y={baseY - h}
                width={slot * 0.7}
                height={h}
                fill={b.i <= kk ? 'var(--ds-cyan)' : 'var(--ds-text-muted)'}
                opacity={b.i <= kk ? 0.9 : 0.45} style={{ transition: 'all 0.35s ease' }} />
              {(bars.length <= 21 || b.i % 2 === 0) && (
                <text
                  x={pad.left + b.i * slot + slot / 2}
                  y={svgH - 14}
                  fill="var(--ds-text-muted)"
                  fontSize="10"
                  textAnchor="middle"
                >
                  {b.i}
                </text>
              )}
            </g>
          );
        })}
      </g>
    );
  } else {
    const isNormal = kind === 'normal';
    const xMin = isNormal ? mu - 4 * sigma : 0;
    const xMax = isNormal ? mu + 4 * sigma : Math.max(6 / rate, threshold * 1.2);
    const pdf = (x: number) =>
      isNormal ? normalPdf(x, mu, sigma) : rate * Math.exp(-rate * x);
    const t = isNormal
      ? Math.min(Math.max(threshold, xMin), xMax)
      : Math.min(Math.max(threshold, 0), xMax);
    probability = isNormal
      ? normalCdf((t - mu) / sigma)
      : 1 - Math.exp(-rate * t);
    probLabel = `P(X <= ${t.toFixed(isNormal ? 0 : 1)})`;
    mean = isNormal ? mu : 1 / rate;
    variance = isNormal ? sigma * sigma : 1 / (rate * rate);
    story = isNormal
      ? `Symmetric measurement, mu = ${mu}, sigma = ${sigma}. Curve height is density, not probability - the shaded area is P(X <= ${t.toFixed(0)}).`
      : `Waiting time to the next event, lambda = ${rate.toFixed(2)} per unit time, mean wait ${(1 / rate).toFixed(2)}. Shaded area is P(wait <= ${t.toFixed(1)}).`;
    const steps = 140;
    const maxPdf = Math.max(pdf(isNormal ? mu : 0), 0.001);
    const sx = (x: number) => pad.left + ((x - xMin) / (xMax - xMin)) * plotW;
    const sy = (y: number) => baseY - (y / maxPdf) * plotH;
    const pts = Array.from({ length: steps + 1 }, (_, i) => {
      const x = xMin + (i / steps) * (xMax - xMin);
      return { x, px: sx(x), py: sy(pdf(x)) };
    });
    const curve = pts
      .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.px.toFixed(1)} ${pt.py.toFixed(1)}`)
      .join(' ');
    const shadedPts = pts.filter((pt) => pt.x <= t);
    const shaded =
      shadedPts.length > 1
        ? `${shadedPts
            .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.px.toFixed(1)} ${pt.py.toFixed(1)}`)
            .join(' ')} L ${sx(t).toFixed(1)} ${baseY} L ${sx(xMin).toFixed(1)} ${baseY} Z`
        : '';
    const ticks = Array.from({ length: 5 }, (_, i) => xMin + (i / 4) * (xMax - xMin));
    chart = (
      <g>
        {shaded && <path d={shaded} fill="var(--ds-cyan)" opacity={0.3} style={{ transition: 'all 0.35s ease' }} />}
        <path d={curve} fill="none" stroke="var(--ds-cyan)" strokeWidth="2.5" style={{ transition: 'all 0.35s ease' }} />
        <line x1={sx(t)} y1={pad.top} x2={sx(t)} y2={baseY} stroke="var(--ds-text-primary)" strokeDasharray="4 3" style={{ transition: 'all 0.35s ease' }} />
        {ticks.map((v, i) => (
          <text
            key={i}
            x={sx(v)}
            y={svgH - 14}
            fill="var(--ds-text-muted)"
            fontSize="10"
            textAnchor="middle"
          >
            {v.toFixed(isNormal ? 0 : 1)}
          </text>
        ))}
      </g>
    );
  }

  return (
    <div
      className="ds-glass-panel"
      style={{
        padding: '2rem',
        borderRadius: '4px',
        border: '1px solid var(--ds-border-strong)',
        background: 'var(--ds-bg-surface)',
        marginBottom: '2.5rem',
      }}
    >
      <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap' }}>
        <Tag type="cyan" size="md">Section 3.7</Tag>
        <span style={{ fontSize: '0.8125rem', color: 'var(--ds-text-muted)' }}>
          Theoretical probability models - not the observed shape of Topic 3.2
        </span>
      </div>
      <h3 style={{ fontSize: '1.35rem', fontWeight: 600, color: 'var(--ds-text-primary)', marginBottom: '0.5rem' }}>
        Probability Distribution Lab: PMF Bars, PDF Area, Mean and Variance
      </h3>
      <p style={{ fontSize: '0.875rem', color: 'var(--ds-text-secondary)', lineHeight: 1.6, marginBottom: '1.25rem' }}>
        {story}
      </p>

      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
        {(['binomial', 'poisson', 'normal', 'exponential'] as DistKind[]).map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => {
              setKind(d);
              setThreshold(d === 'exponential' ? 3 : 85);
            }}
            style={{
              padding: '8px 14px',
              borderRadius: '4px',
              cursor: 'pointer',
              border: '1px solid var(--ds-cyan)',
              background: kind === d ? 'var(--ds-cyan)' : 'var(--ds-bg-surface)',
              color: kind === d ? '#000' : 'var(--ds-text-primary)',
              fontWeight: 600,
              textTransform: 'capitalize',
            }}
          >
            {d}
          </button>
        ))}
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '16px',
          padding: '16px',
          background: 'var(--ds-bg-surface)',
          border: '1px solid var(--ds-border-subtle)',
          borderRadius: '4px',
          marginBottom: '1.25rem',
        }}
      >
        {kind === 'binomial' && (
          <>
            <label style={sliderRow}>
              Trials n = {n}
              <input type="range" min={2} max={30} step={1} value={n} onChange={(e) => setN(Number(e.target.value))} />
            </label>
            <label style={sliderRow}>
              Success probability p = {p.toFixed(2)}
              <input type="range" min={0.05} max={0.95} step={0.05} value={p} onChange={(e) => setP(Number(e.target.value))} />
            </label>
          </>
        )}
        {kind === 'poisson' && (
          <label style={sliderRow}>
            Rate lambda = {lambda.toFixed(1)} per interval
            <input type="range" min={0.5} max={12} step={0.5} value={lambda} onChange={(e) => setLambda(Number(e.target.value))} />
          </label>
        )}
        {kind === 'normal' && (
          <>
            <label style={sliderRow}>
              Mean mu = {mu}
              <input type="range" min={40} max={90} step={1} value={mu} onChange={(e) => setMu(Number(e.target.value))} />
            </label>
            <label style={sliderRow}>
              SD sigma = {sigma}
              <input type="range" min={2} max={20} step={1} value={sigma} onChange={(e) => setSigma(Number(e.target.value))} />
            </label>
          </>
        )}
        {kind === 'exponential' && (
          <label style={sliderRow}>
            Rate lambda = {rate.toFixed(2)} (mean wait {(1 / rate).toFixed(2)})
            <input type="range" min={0.1} max={1.5} step={0.05} value={rate} onChange={(e) => setRate(Number(e.target.value))} />
          </label>
        )}
        {(kind === 'binomial' || kind === 'poisson') && (
          <label style={sliderRow}>
            Threshold k = {k} for P(X &lt;= k)
            <input type="range" min={0} max={30} step={1} value={k} onChange={(e) => setK(Number(e.target.value))} />
          </label>
        )}
        {kind === 'normal' && (
          <label style={sliderRow}>
            Threshold x = {threshold} for P(X &lt;= x)
            <input type="range" min={0} max={140} step={1} value={threshold} onChange={(e) => setThreshold(Number(e.target.value))} />
          </label>
        )}
        {kind === 'exponential' && (
          <label style={sliderRow}>
            Threshold t = {threshold.toFixed(1)} for P(wait &lt;= t)
            <input type="range" min={0} max={12} step={0.5} value={threshold} onChange={(e) => setThreshold(Number(e.target.value))} />
          </label>
        )}
      </div>

      <svg
        viewBox={`0 0 ${svgW} ${svgH}`}
        style={{ width: '100%', height: 'auto', display: 'block', background: 'var(--ds-bg-surface)', borderRadius: '4px' }}
        role="img"
        aria-label={`${kind} distribution chart`}
      >
        <line x1={pad.left} y1={baseY} x2={svgW - pad.right} y2={baseY} stroke="var(--ds-border-strong)" strokeWidth="1.5" style={{ transition: 'all 0.35s ease' }} />
        {chart}
      </svg>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '12px',
          marginTop: '1.25rem',
        }}
      >
        {[
          ['Mean E[X]', mean.toFixed(3)],
          ['Variance Var(X)', variance.toFixed(3)],
          ['SD', Math.sqrt(variance).toFixed(3)],
          [probLabel, probability.toFixed(4)],
        ].map(([label, value]) => (
          <div
            key={label}
            style={{
              padding: '14px',
              background: 'var(--ds-bg-surface)',
              borderLeft: '3px solid var(--ds-cyan)',
              borderRadius: '4px',
            }}
          >
            <div style={{ fontSize: '0.75rem', color: 'var(--ds-cyan)', fontWeight: 600 }}>{label}</div>
            <div style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--ds-text-primary)' }}>{value}</div>
          </div>
        ))}
      </div>
      <p style={{ fontSize: '0.8125rem', color: 'var(--ds-text-secondary)', lineHeight: 1.6, marginTop: '1rem' }}>
        Try Binomial n = 10, p = 0.30, k = 3: P(X &lt;= 3) = 0.6496. Poisson lambda = 4, k = 2:
        0.2381. Normal mu = 70, sigma = 10, x = 85: 0.9332, so P(X &gt; 85) = 0.0668. Exponential
        lambda = 0.50, t = 1: 0.3935.
      </p>
    </div>
  );
}
