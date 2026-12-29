'use client';

import React, { useState } from 'react';
import { Tag } from '@carbon/react';

const N_PER_GROUP = 10;
const K = 3;
const GRAND = 75;
const F_CRIT = 3.35; // approx F(2,27) 5% critical value

export function AnovaLab() {
  const [spread, setSpread] = useState(10);
  const [sd, setSd] = useState(4);

  const means = [GRAND - spread, GRAND, GRAND + spread];
  const labels = ['Batch A', 'Batch B', 'Batch C'];
  const colors = ['var(--ds-blue)', 'var(--ds-teal)', 'var(--ds-purple, #8a3ffc)'];

  // SSB = sum n*(mean_j - grand)^2 ; SSW = (N-k)*sd^2 (pooled within-group variance)
  const ssb = means.reduce((acc, m) => acc + N_PER_GROUP * (m - GRAND) ** 2, 0);
  const ssw = (K * N_PER_GROUP - K) * sd * sd;
  const msb = ssb / (K - 1);
  const msw = ssw / (K * N_PER_GROUP - K);
  const f = msw === 0 ? 0 : msb / msw;
  const eta2 = ssb + ssw === 0 ? 0 : ssb / (ssb + ssw);
  const significant = f > F_CRIT;

  const W = 520, H = 280, PAD = 44, Y_MIN = 30, Y_MAX = 120;
  const y = (v: number) => H - PAD - ((v - Y_MIN) / (Y_MAX - Y_MIN)) * (H - 2 * PAD);

  return (
    <div className="ds-glass-panel" style={{ padding: '2rem', borderRadius: '4px', border: '1px solid var(--ds-border-subtle)', marginBottom: '2rem', background: 'var(--ds-bg-surface)' }}>
      <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap' }}>
        <Tag type="blue" size="md">Section 3.9</Tag>
        <span style={{ fontWeight: 600, color: 'var(--ds-text-primary)' }}>ANOVA Lab: Signal (Between) vs Noise (Within)</span>
      </div>
      <p style={{ color: 'var(--ds-text-secondary)', lineHeight: 1.5, marginBottom: '1.25rem' }}>
        Three batches of n = {N_PER_GROUP} each. Move the group means apart (signal) or inflate the within-group
        standard deviation (noise) and watch F = MSB/MSW respond. Whiskers show mean ± 1 SD.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '1.25rem' }}>
        <label style={{ color: 'var(--ds-text-primary)', fontSize: '0.875rem' }}>
          Group-mean spread: ±{spread} marks (means {means.join(', ')})
          <input type="range" min={0} max={20} step={1} value={spread} onChange={(e) => setSpread(Number(e.target.value))} style={{ width: '100%' }} aria-label="Group mean spread" />
        </label>
        <label style={{ color: 'var(--ds-text-primary)', fontSize: '0.875rem' }}>
          Within-group SD: {sd} marks
          <input type="range" min={1} max={15} step={0.5} value={sd} onChange={(e) => setSd(Number(e.target.value))} style={{ width: '100%' }} aria-label="Within group standard deviation" />
        </label>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', maxWidth: '560px', height: 'auto', display: 'block', margin: '0 auto' }} role="img" aria-label="Bar chart of group means with standard deviation whiskers">
        {[40, 60, 80, 100, 120].map((tick) => (
          <g key={tick}>
            <line x1={PAD} y1={y(tick)} x2={W - PAD} y2={y(tick)} stroke="var(--ds-border-subtle)" strokeDasharray="3 3" style={{ transition: 'all 0.35s ease' }} />
            <text x={PAD - 8} y={y(tick) + 4} textAnchor="end" fill="var(--ds-text-muted)" fontSize="10">{tick}</text>
          </g>
        ))}
        <line x1={PAD} y1={y(GRAND)} x2={W - PAD} y2={y(GRAND)} stroke="var(--ds-text-muted)" strokeDasharray="6 4" style={{ transition: 'all 0.35s ease' }} />
        <text x={W - PAD} y={y(GRAND) - 6} textAnchor="end" fill="var(--ds-text-muted)" fontSize="10">grand mean {GRAND}</text>
        {means.map((m, i) => {
          const cx = PAD + ((i + 0.5) * (W - 2 * PAD)) / K;
          const bw = 72;
          return (
            <g key={labels[i]}>
              <rect x={cx - bw / 2} y={y(m)} width={bw} height={Math.max(0, y(Y_MIN) - y(m))} fill={colors[i]} opacity={0.75} rx={3} style={{ transition: 'all 0.35s ease' }} />
              <line x1={cx} y1={y(Math.min(Y_MAX, m + sd))} x2={cx} y2={y(Math.max(Y_MIN, m - sd))} stroke="var(--ds-text-primary)" strokeWidth={2} style={{ transition: 'all 0.35s ease' }} />
              <line x1={cx - 14} y1={y(Math.min(Y_MAX, m + sd))} x2={cx + 14} y2={y(Math.min(Y_MAX, m + sd))} stroke="var(--ds-text-primary)" strokeWidth={2} style={{ transition: 'all 0.35s ease' }} />
              <line x1={cx - 14} y1={y(Math.max(Y_MIN, m - sd))} x2={cx + 14} y2={y(Math.max(Y_MIN, m - sd))} stroke="var(--ds-text-primary)" strokeWidth={2} style={{ transition: 'all 0.35s ease' }} />
              <text x={cx} y={y(m) - 10} textAnchor="middle" fill="var(--ds-text-primary)" fontSize="12" fontWeight={600}>{m}</text>
              <text x={cx} y={H - 14} textAnchor="middle" fill="var(--ds-text-muted)" fontSize="11">{labels[i]}</text>
            </g>
          );
        })}
      </svg>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '0.75rem', margin: '1rem 0', fontFamily: 'var(--ds-font-mono)', fontSize: '0.8125rem', color: 'var(--ds-text-primary)' }}>
        <div>SSB = {ssb.toFixed(0)}<br /><span style={{ color: 'var(--ds-text-muted)' }}>df = {K - 1}, MSB = {msb.toFixed(1)}</span></div>
        <div>SSW = {ssw.toFixed(0)}<br /><span style={{ color: 'var(--ds-text-muted)' }}>df = {K * N_PER_GROUP - K}, MSW = {msw.toFixed(1)}</span></div>
        <div>F(2, 27) = {f.toFixed(2)}<br /><span style={{ color: 'var(--ds-text-muted)' }}>5% critical ≈ {F_CRIT}</span></div>
        <div>η² = {eta2.toFixed(3)}<br /><span style={{ color: 'var(--ds-text-muted)' }}>variance explained</span></div>
      </div>

      <p style={{ color: significant ? 'var(--ds-teal)' : 'var(--ds-text-secondary)', lineHeight: 1.5, fontWeight: 600 }}>
        {spread === 0
          ? 'All means are equal, so SSB = 0 and F = 0: no signal at all.'
          : significant
            ? `F = ${f.toFixed(2)} exceeds the ≈${F_CRIT} critical value: reject H0 — at least one batch mean differs. Run Tukey HSD to find which pairs.`
            : `F = ${f.toFixed(2)} is below the ≈${F_CRIT} critical value: the mean gaps could plausibly be sampling noise. Fail to reject H0.`}
      </p>
      <p style={{ color: 'var(--ds-text-muted)', fontSize: '0.8125rem' }}>
        Note: SSW is constructed from the pooled SD slider, so this is an exact ANOVA table for data with these means and SD.
      </p>
    </div>
  );
}
