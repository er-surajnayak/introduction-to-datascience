'use client';

import React, { useMemo, useState } from 'react';
import { Tag } from '@carbon/react';

/**
 * CovarianceMatrixLab (Topic 3.5)
 * Sliders control correlation r and the two standard deviations.
 * The 2x2 covariance matrix updates live: variances on the diagonal,
 * Cov(X, Y) = r * sdX * sdY off the diagonal. The scatter is generated
 * deterministically (seeded) from the same r and scales, so students can
 * see that changing scale stretches the cloud and inflates covariance
 * while r stays exactly where they set it.
 */

// Deterministic pseudo-random generator (mulberry32) so the scatter is
// stable across re-renders and identical for every student.
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Standard-normal pairs via Box-Muller from the seeded uniform stream.
function standardNormalPairs(count: number, seed: number): Array<[number, number]> {
  const rand = mulberry32(seed);
  const pairs: Array<[number, number]> = [];
  while (pairs.length < count) {
    const u1 = Math.max(rand(), 1e-9);
    const u2 = rand();
    const radius = Math.sqrt(-2 * Math.log(u1));
    pairs.push([radius * Math.cos(2 * Math.PI * u2), radius * Math.sin(2 * Math.PI * u2)]);
  }
  return pairs;
}

const BASE_PAIRS = standardNormalPairs(90, 20261229);

function cellBackground(value: number, maxAbs: number): string {
  const intensity = maxAbs === 0 ? 0 : Math.min(1, Math.abs(value) / maxAbs);
  const pct = Math.round(8 + intensity * 62);
  const hue = value >= 0 ? 'var(--ds-cyan)' : 'var(--ds-magenta)';
  return `color-mix(in srgb, ${hue} ${pct}%, transparent)`;
}

export function CovarianceMatrixLab() {
  const [r, setR] = useState(0.7);
  const [sdX, setSdX] = useState(2);
  const [sdY, setSdY] = useState(5);

  const varX = sdX * sdX;
  const varY = sdY * sdY;
  const cov = r * sdX * sdY;
  const maxAbs = Math.max(varX, varY, Math.abs(cov));

  const points = useMemo(() => {
    const spread = Math.sqrt(Math.max(0, 1 - r * r));
    return BASE_PAIRS.map(([z1, z2]) => ({
      x: sdX * z1,
      y: sdY * (r * z1 + spread * z2),
    }));
  }, [r, sdX, sdY]);

  // SVG geometry: symmetric axes sized to the larger scale so stretching
  // one variable visibly stretches the cloud.
  const size = 320;
  const pad = 34;
  const axisMax = Math.max(sdX, sdY) * 3;
  const toSvg = (v: number) => size / 2 + (v / axisMax) * (size / 2 - pad);

  const direction =
    r > 0.05 ? 'move together (positive)' : r < -0.05 ? 'move in opposite directions (negative)' : 'show almost no linear co-movement';

  const sliderRow = (
    label: string,
    value: number,
    min: number,
    max: number,
    step: number,
    onChange: (v: number) => void,
    format: (v: number) => string,
  ) => (
    <label style={{ display: 'block', marginBottom: '1rem' }}>
      <span
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          color: 'var(--ds-text-primary)',
          fontSize: '0.875rem',
          marginBottom: '0.35rem',
        }}
      >
        <span>{label}</span>
        <strong style={{ fontFamily: 'var(--ds-font-mono)' }}>{format(value)}</strong>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ width: '100%', accentColor: 'var(--ds-cyan)' }}
        aria-label={label}
      />
    </label>
  );

  const matrixCell = (label: string, value: number, caption: string) => (
    <div
      style={{
        background: cellBackground(value, maxAbs),
        border: '1px solid var(--ds-border-subtle)',
        borderRadius: '8px',
        padding: '0.9rem 0.75rem',
        textAlign: 'center',
        minWidth: 0,
      }}
    >
      <div style={{ color: 'var(--ds-text-muted)', fontSize: '0.75rem', marginBottom: '0.25rem' }}>{label}</div>
      <div
        style={{
          color: 'var(--ds-text-primary)',
          fontFamily: 'var(--ds-font-mono)',
          fontSize: '1.35rem',
          fontWeight: 700,
        }}
      >
        {value.toFixed(2)}
      </div>
      <div style={{ color: 'var(--ds-text-secondary)', fontSize: '0.72rem', marginTop: '0.25rem' }}>{caption}</div>
    </div>
  );

  return (
    <section
      className="ds-glass-panel"
      style={{
        background: 'var(--ds-bg-surface)',
        border: '1px solid var(--ds-border-subtle)',
        borderRadius: '12px',
        padding: '1.5rem',
        color: 'var(--ds-text-primary)',
      }}
    >
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center', marginBottom: '0.75rem' }}>
        <h3 style={{ margin: 0, fontSize: '1.15rem' }}>Covariance Matrix Lab</h3>
        <Tag type="cyan">Topic 3.5</Tag>
        <Tag type="purple">Cov(X, Y) = r × sdX × sdY</Tag>
      </div>
      <p style={{ color: 'var(--ds-text-secondary)', marginTop: 0, lineHeight: 1.55 }}>
        Set the correlation and the two scales. The diagonal holds variances (sd²), the off-diagonal holds
        covariance. Then drag a scale slider: the covariance and the cloud stretch, but{' '}
        <strong style={{ color: 'var(--ds-text-primary)' }}>r does not move</strong> — that is scale dependence in
        action.
      </p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '1.5rem',
          alignItems: 'start',
        }}
      >
        <div>
          {sliderRow('Correlation r', r, -0.9, 0.9, 0.05, setR, (v) => v.toFixed(2))}
          {sliderRow('sd of X (e.g. study hours)', sdX, 0.5, 6, 0.5, setSdX, (v) => v.toFixed(1))}
          {sliderRow('sd of Y (e.g. marks)', sdY, 0.5, 12, 0.5, setSdY, (v) => v.toFixed(1))}

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '0.6rem',
              marginTop: '0.5rem',
            }}
            aria-label="2 by 2 covariance matrix"
          >
            {matrixCell('Var(X) = sdX²', varX, 'diagonal: variance of X')}
            {matrixCell('Cov(X, Y)', cov, 'off-diagonal: r × sdX × sdY')}
            {matrixCell('Cov(Y, X)', cov, 'symmetric: same value')}
            {matrixCell('Var(Y) = sdY²', varY, 'diagonal: variance of Y')}
          </div>

          <p style={{ color: 'var(--ds-text-secondary)', lineHeight: 1.55, fontSize: '0.9rem' }}>
            Check: r = Cov(X, Y) / (sdX × sdY) = {cov.toFixed(2)} / ({sdX.toFixed(1)} × {sdY.toFixed(1)}) ={' '}
            <strong style={{ color: 'var(--ds-cyan)', fontFamily: 'var(--ds-font-mono)' }}>
              {(cov / (sdX * sdY)).toFixed(2)}
            </strong>
            . X and Y {direction}. Doubling sdY would double the covariance to {(cov * 2).toFixed(2)} while r stays{' '}
            {r.toFixed(2)} — never rank relationships by raw covariance across different units.
          </p>
        </div>

        <div>
          <svg
            viewBox={`0 0 ${size} ${size}`}
            role="img"
            aria-label={`Scatter plot generated with correlation ${r.toFixed(2)}, sdX ${sdX}, sdY ${sdY}`}
            style={{
              width: '100%',
              maxWidth: '380px',
              display: 'block',
              margin: '0 auto',
              background: 'var(--ds-bg-core)',
              border: '1px solid var(--ds-border-subtle)',
              borderRadius: '10px',
            }}
          >
            <line x1={pad} y1={size / 2} x2={size - pad} y2={size / 2} stroke="var(--ds-border-strong)" strokeWidth="1" style={{ transition: 'all 0.35s ease' }} />
            <line x1={size / 2} y1={pad} x2={size / 2} y2={size - pad} stroke="var(--ds-border-strong)" strokeWidth="1" style={{ transition: 'all 0.35s ease' }} />
            {points.map((p, i) => (
              <circle
                key={i}
                cx={Math.max(pad / 2, Math.min(size - pad / 2, toSvg(p.x)))}
                cy={Math.max(pad / 2, Math.min(size - pad / 2, size - toSvg(p.y)))}
                r="3.2"
                fill={cov >= 0 ? 'var(--ds-cyan)' : 'var(--ds-magenta)'}
                opacity="0.75"
              />
            ))}
            <text x={size - pad} y={size / 2 - 8} textAnchor="end" fill="var(--ds-text-muted)" fontSize="11">
              X (sd = {sdX.toFixed(1)})
            </text>
            <text x={size / 2 + 8} y={pad - 8} fill="var(--ds-text-muted)" fontSize="11">
              Y (sd = {sdY.toFixed(1)})
            </text>
          </svg>
          <p style={{ color: 'var(--ds-text-muted)', fontSize: '0.82rem', textAlign: 'center', lineHeight: 1.5 }}>
            90 deterministic points generated from r = {r.toFixed(2)}: the tilt of the cloud is set by r, its stretch
            by sdX and sdY. Covariance feels both; correlation feels only the tilt.
          </p>
        </div>
      </div>
    </section>
  );
}
