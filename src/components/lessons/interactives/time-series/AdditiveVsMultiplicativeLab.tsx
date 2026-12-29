'use client';

import React, { useState } from 'react';
import { Slider, Tag } from '@carbon/react';
import { buildPolylinePath, scaleLinear } from './timeSeriesMath';

export function AdditiveVsMultiplicativeLab() {
  const [slope, setSlope] = useState<number>(2.5);
  const n = 36;

  const addVals = Array.from({ length: n }, (_, t) => 40 + slope * t + 14 * Math.sin((2 * Math.PI * t) / 8));
  const mulVals = Array.from({ length: n }, (_, t) => (40 + slope * t) * (1 + 0.3 * Math.sin((2 * Math.PI * t) / 8)));

  const renderChart = (title: string, subtitle: string, vals: number[], color: string) => {
    const w = 310;
    const h = 135;
    const pad = { top: 14, right: 12, bottom: 18, left: 34 };
    const minV = Math.min(...vals) - 4;
    const maxV = Math.max(...vals) + 4;
    const path = buildPolylinePath(
      vals.map((v, i) => ({
        x: scaleLinear(i, 0, n - 1, pad.left, w - pad.right),
        y: scaleLinear(v, minV, maxV, h - pad.bottom, pad.top),
      }))
    );
    return (
      <div style={{ background: 'var(--ds-bg-core)', padding: '0.75rem', borderRadius: '4px', border: '1px solid var(--ds-border-subtle)' }}>
        <div style={{ fontSize: '0.82rem', fontWeight: 600, color, marginBottom: '2px' }}>{title}</div>
        <div style={{ fontSize: '0.72rem', color: 'var(--ds-text-muted)', marginBottom: '6px' }}>{subtitle}</div>
        <svg viewBox={`0 0 ${w} ${h}`} style={{ width: '100%', height: 'auto', display: 'block' }}>
          <path d={path} fill="none" stroke={color} strokeWidth="2.3" strokeLinejoin="round" />
        </svg>
      </div>
    );
  };

  return (
    <div
      className="ds-glass-panel"
      style={{
        padding: '1.5rem',
        borderRadius: '4px',
        border: '1px solid var(--ds-border-subtle)',
        marginBottom: '1.5rem',
        background: 'var(--ds-bg-surface)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '0.75rem' }}>
        <Tag type="green" size="sm">Visual Guide 4.5A</Tag>
        <span style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--ds-text-primary)' }}>
          Spot the Model in 5 Seconds: Additive vs. Multiplicative
        </span>
      </div>

      <div style={{ background: 'var(--ds-bg-core)', padding: '0.85rem 1.1rem', borderRadius: '4px', border: '1px solid var(--ds-border-subtle)', marginBottom: '0.9rem' }}>
        <Slider
          id="ts-add-mul-slope"
          labelText={`Trend Growth Slope = ${slope.toFixed(1)}`}
          min={0}
          max={4}
          step={0.5}
          value={slope}
          onChange={(e) => typeof e.value === 'number' && setSlope(e.value)}
        />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0.85rem' }}>
        {renderChart(
          'Additive: Y = T + S + R',
          'Wave height stays CONSTANT as trend rises',
          addVals,
          'var(--ds-teal)'
        )}
        {renderChart(
          'Multiplicative: Y = T × S × R',
          'Wave height EXPANDS like a funnel with trend',
          mulVals,
          'var(--ds-purple)'
        )}
      </div>
    </div>
  );
}
