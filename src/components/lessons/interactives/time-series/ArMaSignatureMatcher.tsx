'use client';

import React, { useState } from 'react';
import { Button, Tag } from '@carbon/react';

const PATTERNS = [
  {
    id: 'ar1',
    name: 'AR(1)',
    acf: [1, 0.78, 0.61, 0.47, 0.37, 0.28, 0.21],
    pacf: [1, 0.78, 0.04, -0.03, 0.02, -0.01, 0.02],
    rule: 'ACF decays geometrically; PACF cuts off sharply after lag 1.',
    tip: 'Use p = 1 (PACF tells you AR order p).',
  },
  {
    id: 'ma1',
    name: 'MA(1)',
    acf: [1, 0.68, 0.03, -0.04, 0.02, -0.02, 0.01],
    pacf: [1, 0.68, -0.45, 0.31, -0.19, 0.12, -0.08],
    rule: 'ACF cuts off sharply after lag 1; PACF tails off alternatingly.',
    tip: 'Use q = 1 (ACF tells you MA order q).',
  },
  {
    id: 'rw',
    name: 'Random Walk',
    acf: [1, 0.96, 0.92, 0.88, 0.84, 0.80, 0.76],
    pacf: [1, 0.96, 0.02, -0.01, 0.01, -0.02, 0.01],
    rule: 'ACF stays near +1.0 and decays VERY slowly across lags.',
    tip: 'Non-stationary! Difference first (d = 1) before picking p or q.',
  },
  {
    id: 'wn',
    name: 'White Noise',
    acf: [1, 0.05, -0.08, 0.03, -0.04, 0.06, -0.02],
    pacf: [1, 0.05, -0.08, 0.02, -0.05, 0.06, -0.01],
    rule: 'Every bar at lags k ≥ 1 stays inside ±1.96/√n.',
    tip: 'GOOD news for residuals (Ljung-Box p > 0.05)!',
  },
];

function MiniBars({ title, bars, color }: { title: string; bars: number[]; color: string }) {
  return (
    <div style={{ background: 'var(--ds-bg-core)', padding: '0.65rem 0.75rem', borderRadius: '4px', border: '1px solid var(--ds-border-subtle)' }}>
      <div style={{ fontSize: '0.72rem', fontFamily: 'var(--ds-font-mono)', color, marginBottom: '6px' }}>{title}</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', height: '72px' }}>
        {bars.map((v, i) => (
          <div key={i} style={{ flex: 1, height: '100%', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ position: 'absolute', left: 0, right: 0, top: '50%', height: '1px', background: 'var(--ds-border-subtle)' }} />
            <div
              style={{
                position: 'absolute',
                width: '8px',
                borderRadius: '2px',
                background: i === 0 ? 'var(--ds-text-muted)' : color,
                height: `${Math.abs(v) * 44}%`,
                bottom: v >= 0 ? '50%' : undefined,
                top: v < 0 ? '50%' : undefined,
                transition: 'all 0.35s ease',
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function ArMaSignatureMatcher() {
  const [idx, setIdx] = useState(0);
  const [revealed, setRevealed] = useState(true);
  const p = PATTERNS[idx];

  return (
    <div
      className="ds-glass-panel"
      style={{
        padding: '1.5rem',
        borderRadius: '4px',
        border: '1px solid var(--ds-border-subtle)',
        marginBottom: '1.75rem',
        background: 'var(--ds-bg-surface)',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '0.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <Tag type="teal" size="sm">Visual Guide 4.6B</Tag>
          <span style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--ds-text-primary)' }}>
            Box–Jenkins Correlogram Signature Deck
          </span>
        </div>
        <Button size="sm" kind="ghost" onClick={() => setRevealed((r) => !r)}>
          {revealed ? 'Hide Rule (Quiz Mode)' : 'Reveal Rule'}
        </Button>
      </div>

      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '1rem' }}>
        {PATTERNS.map((item, i) => (
          <Button key={item.id} size="sm" kind={idx === i ? 'primary' : 'tertiary'} onClick={() => setIdx(i)}>
            {item.name}
          </Button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.85rem', marginBottom: '0.9rem' }}>
        <MiniBars title="ACF Signature (lags 0..6)" bars={p.acf} color="var(--ds-cyan)" />
        <MiniBars title="PACF Signature (lags 0..6)" bars={p.pacf} color="var(--ds-teal)" />
      </div>

      {revealed && (
        <div style={{ background: 'var(--ds-bg-core)', padding: '0.75rem 1rem', borderRadius: '4px', borderLeft: '3px solid var(--ds-amber)', fontSize: '0.84rem', color: 'var(--ds-text-primary)' }}>
          <strong>{p.name}:</strong> {p.rule} <span style={{ color: 'var(--ds-amber)' }}>{p.tip}</span>
        </div>
      )}
    </div>
  );
}
