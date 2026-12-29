'use client';

import React, { useState } from 'react';
import { Tag } from '@carbon/react';

const SAMPLE_MEAN = 72;
const TRUE_MEAN = 70;
// Deterministic pseudo-standard-normal draws for 20 repeated samples.
const Z_DRAWS = [-1.82, -0.94, -0.41, 0.12, 0.67, 1.35, -2.24, 0.38, -1.15, 0.91, -0.07, 1.78, -0.63, 0.25, 2.41, -1.47, 0.54, -0.28, 1.02, -0.79];
const CRITICAL: Record<string, number> = { '90': 1.645, '95': 1.96, '99': 2.576 };

export function ConfidenceIntervalLab() {
  const [n, setN] = useState(36);
  const [sd, setSd] = useState(12);
  const [level, setLevel] = useState('95');

  const crit = CRITICAL[level];
  const se = sd / Math.sqrt(n);
  const margin = crit * se;
  const low = SAMPLE_MEAN - margin;
  const high = SAMPLE_MEAN + margin;

  const intervals = Z_DRAWS.map((z) => {
    const m = TRUE_MEAN + z * se;
    return { mean: m, lo: m - margin, hi: m + margin, covers: m - margin <= TRUE_MEAN && TRUE_MEAN <= m + margin };
  });
  const covered = intervals.filter((i) => i.covers).length;

  const W = 560, H = 330, PAD = 46;
  const allLo = Math.min(...intervals.map((i) => i.lo), low);
  const allHi = Math.max(...intervals.map((i) => i.hi), high);
  const span = Math.max(4, allHi - allLo);
  const mid = (allLo + allHi) / 2;
  const xMin = mid - span / 2 - 1, xMax = mid + span / 2 + 1;
  const x = (v: number) => PAD + ((v - xMin) / (xMax - xMin)) * (W - 2 * PAD);
  const rowH = (H - 50) / intervals.length;

  return (
    <div className="ds-glass-panel" style={{ padding: '2rem', borderRadius: '4px', border: '1px solid var(--ds-border-subtle)', marginBottom: '2rem', background: 'var(--ds-bg-surface)' }}>
      <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap' }}>
        <Tag type="blue" size="md">Section 3.10</Tag>
        <span style={{ fontWeight: 600, color: 'var(--ds-text-primary)' }}>Confidence Interval Lab: Width, Coverage, and the Meaning of 95%</span>
      </div>
      <p style={{ color: 'var(--ds-text-secondary)', lineHeight: 1.5, marginBottom: '1.25rem' }}>
        Your sample mean is {SAMPLE_MEAN}. Below, 20 repeated samples are drawn around a true mean of {TRUE_MEAN};
        each gets its own interval. Count how many capture the true mean — that long-run capture rate is what
        &ldquo;{level}% confidence&rdquo; means.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.25rem', marginBottom: '1rem' }}>
        <label style={{ color: 'var(--ds-text-primary)', fontSize: '0.875rem' }}>
          Sample size n = {n}
          <input type="range" min={5} max={200} step={1} value={n} onChange={(e) => setN(Number(e.target.value))} style={{ width: '100%' }} aria-label="Sample size" />
        </label>
        <label style={{ color: 'var(--ds-text-primary)', fontSize: '0.875rem' }}>
          Standard deviation s = {sd}
          <input type="range" min={2} max={30} step={1} value={sd} onChange={(e) => setSd(Number(e.target.value))} style={{ width: '100%' }} aria-label="Standard deviation" />
        </label>
        <label style={{ color: 'var(--ds-text-primary)', fontSize: '0.875rem' }}>
          Confidence level
          <select value={level} onChange={(e) => setLevel(e.target.value)} style={{ width: '100%', padding: '6px', marginTop: '4px' }} aria-label="Confidence level">
            <option value="90">90% (z* = 1.645)</option>
            <option value="95">95% (z* = 1.960)</option>
            <option value="99">99% (z* = 2.576)</option>
          </select>
        </label>
      </div>

      <p style={{ fontFamily: 'var(--ds-font-mono)', fontSize: '0.875rem', color: 'var(--ds-text-primary)' }}>
        SE = {sd}/√{n} = {se.toFixed(3)} · margin = {crit} × {se.toFixed(3)} = {margin.toFixed(2)} ·{' '}
        {level}% CI for your sample: ({low.toFixed(2)}, {high.toFixed(2)}) · width {(2 * margin).toFixed(2)}
      </p>

      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', maxWidth: '600px', height: 'auto', display: 'block', margin: '0 auto' }} role="img" aria-label="Twenty repeated-sample confidence intervals against the true mean">
        <line x1={x(TRUE_MEAN)} y1={10} x2={x(TRUE_MEAN)} y2={H - 30} stroke="var(--ds-teal)" strokeWidth={2} strokeDasharray="6 4" style={{ transition: 'all 0.35s ease' }} />
        <text x={x(TRUE_MEAN)} y={H - 12} textAnchor="middle" fill="var(--ds-teal)" fontSize="11">true mean {TRUE_MEAN}</text>
        {intervals.map((iv, i) => {
          const cy = 18 + i * rowH;
          const color = iv.covers ? 'var(--ds-blue)' : '#da1e28';
          return (
            <g key={i}>
              <line x1={x(iv.lo)} y1={cy} x2={x(iv.hi)} y2={cy} stroke={color} strokeWidth={2} style={{ transition: 'all 0.35s ease' }} />
              <line x1={x(iv.lo)} y1={cy - 4} x2={x(iv.lo)} y2={cy + 4} stroke={color} strokeWidth={2} style={{ transition: 'all 0.35s ease' }} />
              <line x1={x(iv.hi)} y1={cy - 4} x2={x(iv.hi)} y2={cy + 4} stroke={color} strokeWidth={2} style={{ transition: 'all 0.35s ease' }} />
              <circle cx={x(iv.mean)} cy={cy} r={3} fill={color} style={{ transition: 'all 0.35s ease' }} />
            </g>
          );
        })}
      </svg>

      <p style={{ color: 'var(--ds-text-primary)', lineHeight: 1.5, fontWeight: 600 }}>
        Coverage: {covered} of 20 intervals ({(covered * 5)}%) contain the true mean at {level}% confidence.
      </p>
      <p style={{ color: 'var(--ds-text-secondary)', lineHeight: 1.5 }}>
        With only 20 samples the count bounces around the nominal level. Raising confidence widens every interval
        (more coverage, less precision); raising n or lowering s narrows them. Note the intervals that miss are
        exactly those whose sample mean landed more than {crit} standard errors from the truth.
      </p>
    </div>
  );
}
