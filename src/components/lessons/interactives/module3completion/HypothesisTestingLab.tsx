'use client';

import React, { useState } from 'react';
import { Tag } from '@carbon/react';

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

function normalPdf(z: number): number {
  return Math.exp(-0.5 * z * z) / Math.sqrt(2 * Math.PI);
}

const CRITICAL_Z: Record<string, number> = {
  '0.01': 2.575829,
  '0.05': 1.959964,
  '0.10': 1.644854,
};

const SIGMA = 10; // known population SD (marks), so this is a z-test

export function HypothesisTestingLab() {
  const [effect, setEffect] = useState(4); // observed mean difference vs H0
  const [n, setN] = useState(36);
  const [alphaKey, setAlphaKey] = useState('0.05');
  const alpha = Number(alphaKey);
  const zCrit = CRITICAL_Z[alphaKey];

  const se = SIGMA / Math.sqrt(n);
  const z = effect / se;
  const pValue = 2 * (1 - normalCdf(Math.abs(z)));
  const reject = pValue <= alpha;
  const critEffect = zCrit * se;

  const svgW = 640;
  const svgH = 250;
  const pad = { top: 24, right: 20, bottom: 38, left: 20 };
  const plotW = svgW - pad.left - pad.right;
  const plotH = svgH - pad.top - pad.bottom;
  const baseY = pad.top + plotH;
  const zMin = -4;
  const zMax = 4;
  const sx = (v: number) => pad.left + ((v - zMin) / (zMax - zMin)) * plotW;
  const maxPdf = normalPdf(0);
  const sy = (y: number) => baseY - (y / maxPdf) * plotH;

  const steps = 160;
  const pts = Array.from({ length: steps + 1 }, (_, i) => {
    const v = zMin + (i / steps) * (zMax - zMin);
    return { v, px: sx(v), py: sy(normalPdf(v)) };
  });
  const curve = pts
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.px.toFixed(1)} ${pt.py.toFixed(1)}`)
    .join(' ');
  const tailPath = (side: 'left' | 'right') => {
    const seg = pts.filter((pt) => (side === 'left' ? pt.v <= -zCrit : pt.v >= zCrit));
    if (seg.length < 2) return '';
    const startX = side === 'left' ? sx(zMin) : sx(zCrit);
    const endX = side === 'left' ? sx(-zCrit) : sx(zMax);
    return `${seg
      .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.px.toFixed(1)} ${pt.py.toFixed(1)}`)
      .join(' ')} L ${endX.toFixed(1)} ${baseY} L ${startX.toFixed(1)} ${baseY} Z`;
  };
  const zClamped = Math.min(Math.max(z, zMin), zMax);

  const sliderRow: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    fontSize: '0.8125rem',
    color: 'var(--ds-text-primary)',
  };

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
        <Tag type="cyan" size="md">Section 3.8</Tag>
        <span style={{ fontSize: '0.8125rem', color: 'var(--ds-text-muted)' }}>
          Two-tailed z-test, H0: true mean difference = 0, known sigma = {SIGMA} marks
        </span>
      </div>
      <h3 style={{ fontSize: '1.35rem', fontWeight: 600, color: 'var(--ds-text-primary)', marginBottom: '0.5rem' }}>
        Hypothesis Testing Lab: Effect, Sample Size, Alpha and the Rejection Region
      </h3>
      <p style={{ fontSize: '0.875rem', color: 'var(--ds-text-secondary)', lineHeight: 1.6, marginBottom: '1.25rem' }}>
        The curve is the distribution of the z statistic if H0 is true. The shaded tails are the
        rejection region (total area alpha): if the observed z lands there, reject H0. Watch how a
        larger sample shrinks the standard error, so the same effect produces a larger z and a
        smaller p-value.
      </p>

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
        <label style={sliderRow}>
          Observed mean difference = {effect.toFixed(1)} marks
          <input
            type="range"
            min={-8}
            max={8}
            step={0.5}
            value={effect}
            onChange={(e) => setEffect(Number(e.target.value))}
          />
        </label>
        <label style={sliderRow}>
          Sample size n = {n}
          <input
            type="range"
            min={4}
            max={200}
            step={1}
            value={n}
            onChange={(e) => setN(Number(e.target.value))}
          />
        </label>
        <label style={sliderRow}>
          Significance level alpha
          <select
            value={alphaKey}
            onChange={(e) => setAlphaKey(e.target.value)}
            style={{
              padding: '8px',
              borderRadius: '4px',
              background: 'var(--ds-bg-surface)',
              color: 'var(--ds-text-primary)',
              border: '1px solid var(--ds-border-strong)',
            }}
          >
            <option value="0.01">0.01 (strict)</option>
            <option value="0.05">0.05 (standard)</option>
            <option value="0.10">0.10 (lenient)</option>
          </select>
        </label>
      </div>

      <svg
        viewBox={`0 0 ${svgW} ${svgH}`}
        style={{ width: '100%', height: 'auto', display: 'block', background: 'var(--ds-bg-surface)', borderRadius: '4px' }}
        role="img"
        aria-label={`Standard normal curve with rejection regions beyond plus or minus ${zCrit.toFixed(2)} and observed z ${z.toFixed(2)}`}
      >
        <path d={tailPath('left')} fill="#da1e28" opacity={0.45} style={{ transition: 'all 0.35s ease' }} />
        <path d={tailPath('right')} fill="#da1e28" opacity={0.45} style={{ transition: 'all 0.35s ease' }} />
        <path d={curve} fill="none" stroke="var(--ds-cyan)" strokeWidth="2.5" style={{ transition: 'all 0.35s ease' }} />
        <line x1={pad.left} y1={baseY} x2={svgW - pad.right} y2={baseY} stroke="var(--ds-border-strong)" strokeWidth="1.5" style={{ transition: 'all 0.35s ease' }} />
        <line x1={sx(0)} y1={pad.top} x2={sx(0)} y2={baseY} stroke="var(--ds-text-muted)" strokeDasharray="2 3" style={{ transition: 'all 0.35s ease' }} />
        <line
          x1={sx(zClamped)}
          y1={sy(normalPdf(zClamped))}
          x2={sx(zClamped)}
          y2={baseY}
          stroke="var(--ds-text-primary)"
          strokeWidth="2.5" style={{ transition: 'all 0.35s ease' }} />
        <text
          x={sx(zClamped)}
          y={Math.max(sy(normalPdf(zClamped)) - 8, 12)}
          fill="var(--ds-text-primary)"
          fontSize="11"
          fontWeight="700"
          textAnchor="middle"
        >
          z = {z.toFixed(2)}
        </text>
        {[-3, -2, -1, 0, 1, 2, 3].map((v) => (
          <text key={v} x={sx(v)} y={svgH - 16} fill="var(--ds-text-muted)" fontSize="10" textAnchor="middle">
            {v}
          </text>
        ))}
        <text x={sx(-zCrit)} y={baseY + 30} fill="#fa4d56" fontSize="10" textAnchor="middle">
          -{zCrit.toFixed(2)}
        </text>
        <text x={sx(zCrit)} y={baseY + 30} fill="#fa4d56" fontSize="10" textAnchor="middle">
          +{zCrit.toFixed(2)}
        </text>
      </svg>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
          gap: '12px',
          marginTop: '1.25rem',
        }}
      >
        {[
          ['Standard error', `${se.toFixed(3)} marks`],
          ['z statistic', z.toFixed(3)],
          ['Two-tailed p-value', pValue < 0.0001 ? pValue.toExponential(2) : pValue.toFixed(4)],
          ['Effect needed to reject', `|diff| > ${critEffect.toFixed(2)} marks`],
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
            <div style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--ds-text-primary)' }}>{value}</div>
          </div>
        ))}
      </div>

      <div
        style={{
          marginTop: '1.25rem',
          padding: '1rem 1.25rem',
          borderRadius: '4px',
          background: 'var(--ds-bg-surface)',
          borderLeft: `4px solid ${reject ? '#da1e28' : 'var(--ds-cyan)'}`,
          color: 'var(--ds-text-primary)',
          fontSize: '0.9375rem',
          lineHeight: 1.6,
        }}
      >
        <strong>{reject ? 'Reject H0' : 'Fail to reject H0'}</strong> at alpha = {alpha.toFixed(2)}:{' '}
        {reject
          ? `p = ${pValue.toFixed(4)} <= ${alpha.toFixed(2)}, so a difference this large would be surprising if the true difference were 0. This could still be a Type I error - that happens with probability alpha when H0 is true.`
          : `p = ${pValue.toFixed(4)} > ${alpha.toFixed(2)}, so the evidence is not strong enough. This does not prove the true difference is 0; if a real effect exists, this is a Type II error. Larger n raises power (1 - beta) and makes real effects easier to detect.`}
      </div>
      <p style={{ fontSize: '0.8125rem', color: 'var(--ds-text-secondary)', lineHeight: 1.6, marginTop: '1rem' }}>
        Default check: difference 4 marks, n = 36, sigma = 10 gives SE = 1.667, z = 2.40,
        p = 0.0164, so reject H0 at alpha = 0.05 but not at alpha = 0.01. Note this lab uses a
        z-test (sigma known); with sigma estimated from the sample you would use a t-test with
        df = n - 1, whose critical values are slightly larger.
      </p>
    </div>
  );
}
