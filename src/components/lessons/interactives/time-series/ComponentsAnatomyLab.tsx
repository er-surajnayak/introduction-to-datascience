'use client';

import React, { useMemo, useState } from 'react';
import { Button, Tag } from '@carbon/react';
import { buildPolylinePath, scaleLinear, seededNoise } from './timeSeriesMath';

export function ComponentsAnatomyLab() {
  const [showT, setShowT] = useState(true);
  const [showS, setShowS] = useState(true);
  const [showC, setShowC] = useState(false);
  const [showR, setShowR] = useState(true);

  const n = 48;
  const combined = useMemo(() => {
    return Array.from({ length: n }, (_, t) => {
      const T = showT ? 20 + 0.9 * t : 35;
      const S = showS ? 11 * Math.sin((2 * Math.PI * t) / 8) : 0;
      const C = showC ? 8 * Math.sin((2 * Math.PI * t) / 31) : 0;
      const R = showR ? 4.5 * seededNoise(t * 11 + 2) : 0;
      return T + S + C + R;
    });
  }, [showT, showS, showC, showR]);

  const width = 680;
  const height = 190;
  const pad = { top: 16, right: 20, bottom: 24, left: 42 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const yMin = 5;
  const yMax = 80;

  const path = buildPolylinePath(
    combined.map((v, i) => ({
      x: scaleLinear(i, 0, n - 1, pad.left, pad.left + plotW),
      y: scaleLinear(v, yMin, yMax, pad.top + plotH, pad.top),
    }))
  );

  const activeFormula = [
    showT ? 'T_t' : null,
    showS ? 'S_t' : null,
    showC ? 'C_t' : null,
    showR ? 'R_t' : null,
  ]
    .filter(Boolean)
    .join(' + ');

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
          <Tag type="teal" size="sm">Visual Guide 4.1B</Tag>
          <span style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--ds-text-primary)' }}>
            Build-a-Series: The 4 Structural Components
          </span>
        </div>
        <span style={{ fontSize: '0.78rem', fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-cyan)' }}>
          Y_t = {activeFormula || 'constant'}
        </span>
      </div>

      <p style={{ fontSize: '0.86rem', color: 'var(--ds-text-secondary)', marginBottom: '1rem', lineHeight: 1.45 }}>
        Toggle components on and off to watch how a real-world time series is constructed by stacking simple waves and drift.
      </p>

      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '1rem' }}>
        <Button size="sm" kind={showT ? 'primary' : 'tertiary'} onClick={() => setShowT((v) => !v)}>
          T: Trend {showT ? 'ON' : 'OFF'}
        </Button>
        <Button size="sm" kind={showS ? 'primary' : 'tertiary'} onClick={() => setShowS((v) => !v)}>
          S: Seasonality {showS ? 'ON' : 'OFF'}
        </Button>
        <Button size="sm" kind={showC ? 'primary' : 'tertiary'} onClick={() => setShowC((v) => !v)}>
          C: Cycle {showC ? 'ON' : 'OFF'}
        </Button>
        <Button size="sm" kind={showR ? 'primary' : 'tertiary'} onClick={() => setShowR((v) => !v)}>
          R: Noise {showR ? 'ON' : 'OFF'}
        </Button>
      </div>

      <div style={{ background: 'var(--ds-bg-core)', borderRadius: '4px', border: '1px solid var(--ds-border-subtle)', padding: '0.75rem', marginBottom: '0.9rem' }}>
        <svg viewBox={`0 0 ${width} ${height}`} style={{ width: '100%', height: 'auto', display: 'block' }}>
          {[20, 40, 60].map((tick) => {
            const y = scaleLinear(tick, yMin, yMax, pad.top + plotH, pad.top);
            return (
              <g key={tick}>
                <line x1={pad.left} y1={y} x2={pad.left + plotW} y2={y} stroke="var(--ds-border-subtle)" strokeDasharray="3 4" />
                <text x={pad.left - 8} y={y + 4} textAnchor="end" fontSize="9.5" fill="var(--ds-text-muted)" fontFamily="var(--ds-font-mono)">
                  {tick}
                </text>
              </g>
            );
          })}
          <path d={path} fill="none" stroke="var(--ds-cyan)" strokeWidth="2.5" strokeLinejoin="round" style={{ transition: 'd 0.35s ease' }} />
        </svg>
      </div>

      {/* Compact Exam Legend Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '0.6rem' }}>
        {[
          { label: 'Trend (T)', note: 'Long-term upward/downward slope', active: showT, color: 'var(--ds-teal)' },
          { label: 'Seasonality (S)', note: 'Fixed calendar period (m = 7, 12)', active: showS, color: 'var(--ds-purple)' },
          { label: 'Cycle (C)', note: 'Variable-length macro swings', active: showC, color: 'var(--ds-amber)' },
          { label: 'Residual (R)', note: 'Random unpredictable jitter', active: showR, color: 'var(--ds-blue)' },
        ].map((c) => (
          <div
            key={c.label}
            style={{
              padding: '0.55rem 0.7rem',
              borderRadius: '4px',
              background: 'var(--ds-bg-core)',
              borderLeft: `3px solid ${c.active ? c.color : 'var(--ds-border-subtle)'}`,
              opacity: c.active ? 1 : 0.55,
              transition: 'all 0.2s ease',
            }}
          >
            <div style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--ds-text-primary)' }}>{c.label}</div>
            <div style={{ fontSize: '0.72rem', color: 'var(--ds-text-muted)' }}>{c.note}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
