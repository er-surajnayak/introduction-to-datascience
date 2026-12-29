'use client';

import React, { useState } from 'react';
import { Tag } from '@carbon/react';

// Deterministic, plausible error curves (RMSE in marks) vs polynomial degree.
// Train error falls monotonically; test error = sqrt(bias^2 + variance + noise^2) is U-shaped.
function errors(degree: number) {
  const bias = 7 / degree; // shrinking systematic error
  const varianceSd = 0.28 * Math.pow(degree, 1.55); // growing sensitivity to the sample
  const noise = 1.2; // irreducible
  const test = Math.sqrt(bias * bias + varianceSd * varianceSd + noise * noise);
  const train = Math.sqrt(noise * noise + Math.pow(6.5 / (degree + 0.6), 2)) * Math.exp(-0.16 * (degree - 1));
  return { bias, varianceSd, noise, train, test };
}

export function StatisticalModellingLab() {
  const [degree, setDegree] = useState(2);
  const cur = errors(degree);
  const zone = degree <= 2 ? 'Underfitting zone' : degree <= 5 ? 'Sweet spot' : 'Overfitting zone';
  const zoneColor = degree <= 2 ? '#da1e28' : degree <= 5 ? 'var(--ds-teal)' : '#da1e28';
  const advice =
    degree <= 2
      ? 'High bias: the model is too stiff to capture the signal. Train and test error are both large.'
      : degree <= 5
        ? 'Bias and variance are balanced: test error is near its minimum. This is where you want to operate.'
        : 'High variance: the model memorises training noise. Train error keeps falling while test error climbs.';

  const W = 560, H = 300, PAD = 48, Y_MAX = 9;
  const x = (d: number) => PAD + ((d - 1) / 8) * (W - 2 * PAD);
  const y = (v: number) => H - PAD - (Math.min(v, Y_MAX) / Y_MAX) * (H - 2 * PAD);
  const degrees = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  const trainPts = degrees.map((d) => `${x(d)},${y(errors(d).train)}`).join(' ');
  const testPts = degrees.map((d) => `${x(d)},${y(errors(d).test)}`).join(' ');
  const biasPct = Math.min(100, (cur.bias / 7) * 100);
  const varPct = Math.min(100, (cur.varianceSd / errors(9).varianceSd) * 100);

  return (
    <div className="ds-glass-panel" style={{ padding: '2rem', borderRadius: '4px', border: '1px solid var(--ds-border-subtle)', marginBottom: '2rem', background: 'var(--ds-bg-surface)' }}>
      <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap' }}>
        <Tag type="blue" size="md">Section 3.11</Tag>
        <span style={{ fontWeight: 600, color: 'var(--ds-text-primary)' }}>Statistical Modelling Lab: The Bias-Variance Tradeoff</span>
      </div>
      <p style={{ color: 'var(--ds-text-secondary)', lineHeight: 1.5, marginBottom: '1.25rem' }}>
        Slide the polynomial degree (model complexity) and watch training error fall forever while test error
        traces a U. Test error here is √(bias² + variance + irreducible noise²), computed from the formulas
        shown in the indicators below.
      </p>

      <label style={{ color: 'var(--ds-text-primary)', fontSize: '0.875rem', display: 'block', marginBottom: '1rem' }}>
        Polynomial degree = {degree} ({degree + 1} parameters) —{' '}
        <span style={{ color: zoneColor, fontWeight: 700 }}>{zone}</span>
        <input type="range" min={1} max={9} step={1} value={degree} onChange={(e) => setDegree(Number(e.target.value))} style={{ width: '100%' }} aria-label="Polynomial degree" />
      </label>

      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', maxWidth: '600px', height: 'auto', display: 'block', margin: '0 auto' }} role="img" aria-label="Train and test error curves versus polynomial degree">
        {[0, 3, 6, 9].map((tick) => (
          <g key={tick}>
            <line x1={PAD} y1={y(tick)} x2={W - PAD} y2={y(tick)} stroke="var(--ds-border-subtle)" strokeDasharray="3 3" style={{ transition: 'all 0.35s ease' }} />
            <text x={PAD - 8} y={y(tick) + 4} textAnchor="end" fill="var(--ds-text-muted)" fontSize="10">{tick}</text>
          </g>
        ))}
        <rect x={x(2.5)} y={PAD - 18} width={x(5.5) - x(2.5)} height={H - 2 * PAD + 18} fill="var(--ds-teal)" opacity={0.08} style={{ transition: 'all 0.35s ease' }} />
        <text x={(x(2.5) + x(5.5)) / 2} y={PAD - 24} textAnchor="middle" fill="var(--ds-teal)" fontSize="10">sweet spot</text>
        <polyline points={trainPts} fill="none" stroke="var(--ds-blue)" strokeWidth={2.5} />
        <polyline points={testPts} fill="none" stroke="#da1e28" strokeWidth={2.5} />
        <circle cx={x(degree)} cy={y(cur.train)} r={5} fill="var(--ds-blue)" style={{ transition: 'all 0.35s ease' }} />
        <circle cx={x(degree)} cy={y(cur.test)} r={5} fill="#da1e28" style={{ transition: 'all 0.35s ease' }} />
        {degrees.map((d) => (
          <text key={d} x={x(d)} y={H - 26} textAnchor="middle" fill="var(--ds-text-muted)" fontSize="10">{d}</text>
        ))}
        <text x={W / 2} y={H - 8} textAnchor="middle" fill="var(--ds-text-muted)" fontSize="11">polynomial degree (complexity)</text>
        <text x={x(8)} y={y(errors(8).train) - 10} fill="var(--ds-blue)" fontSize="11" fontWeight={600}>train RMSE</text>
        <text x={x(7.4)} y={y(errors(8).test) - 10} fill="#da1e28" fontSize="11" fontWeight={600}>test RMSE</text>
      </svg>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', margin: '1rem 0' }}>
        {[
          { label: `Bias (7/degree = ${cur.bias.toFixed(2)})`, pct: biasPct, color: 'var(--ds-blue)' },
          { label: `Variance SD (0.28·degree^1.55 = ${cur.varianceSd.toFixed(2)})`, pct: varPct, color: '#da1e28' },
        ].map((bar) => (
          <div key={bar.label}>
            <div style={{ fontSize: '0.8125rem', color: 'var(--ds-text-primary)', marginBottom: '4px' }}>{bar.label}</div>
            <div style={{ height: '10px', background: 'var(--ds-bg-core)', border: '1px solid var(--ds-border-subtle)', borderRadius: '3px' }}>
              <div style={{ height: '100%', width: `${bar.pct}%`, background: bar.color, borderRadius: '3px', transition: 'width 0.2s' }} />
            </div>
          </div>
        ))}
      </div>

      <p style={{ fontFamily: 'var(--ds-font-mono)', fontSize: '0.875rem', color: 'var(--ds-text-primary)' }}>
        degree {degree}: train RMSE {cur.train.toFixed(2)} · test RMSE {cur.test.toFixed(2)} = √({cur.bias.toFixed(2)}² + {cur.varianceSd.toFixed(2)}² + {cur.noise.toFixed(2)}²)
      </p>
      <p style={{ color: 'var(--ds-text-secondary)', lineHeight: 1.5 }}>{advice}</p>
      <p style={{ color: 'var(--ds-text-muted)', fontSize: '0.8125rem' }}>
        Curves are a deterministic teaching model of the tradeoff, not fitted data — the shapes (monotone train,
        U-shaped test, irreducible floor) are the lesson. Cross-validation is how you find the sweet spot on real data.
      </p>
    </div>
  );
}
