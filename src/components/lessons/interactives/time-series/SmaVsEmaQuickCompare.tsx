'use client';

import React, { useState } from 'react';
import { Slider, Tag } from '@carbon/react';

export function SmaVsEmaQuickCompare() {
  const [span, setSpan] = useState<number>(7);
  const alpha = 2 / (span + 1);
  const smaLag = (span - 1) / 2;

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
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '0.75rem' }}>
        <Tag type="teal" size="sm">Visual Guide 4.3B</Tag>
        <span style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--ds-text-primary)' }}>
          Exam Cheat-Sheet: Span ↔ Alpha Converter &amp; SMA vs. EMA Cards
        </span>
      </div>

      <div style={{ background: 'var(--ds-bg-core)', padding: '1rem 1.25rem', borderRadius: '4px', border: '1px solid var(--ds-border-subtle)', marginBottom: '1rem' }}>
        <Slider
          id="ts-span-converter"
          labelText={`Select Window / Span s = ${span}`}
          min={3}
          max={21}
          step={2}
          value={span}
          onChange={(e) => typeof e.value === 'number' && setSpan(e.value)}
        />
        <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap', marginTop: '0.75rem', fontSize: '0.84rem', fontFamily: 'var(--ds-font-mono)' }}>
          <span style={{ color: 'var(--ds-teal)' }}>
            SMA Lag = ({span}−1)/2 = <strong>{smaLag.toFixed(1)} steps</strong>
          </span>
          <span style={{ color: 'var(--ds-amber)' }}>
            α = 2/({span}+1) = <strong>{alpha.toFixed(3)}</strong>
          </span>
          <span style={{ color: 'var(--ds-cyan)' }}>
            SMA Weight each = <strong>{(100 / span).toFixed(1)}%</strong>
          </span>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '0.75rem' }}>
        <div style={{ background: 'var(--ds-bg-core)', padding: '0.9rem', borderRadius: '4px', borderTop: '3px solid var(--ds-teal)' }}>
          <div style={{ fontSize: '0.86rem', fontWeight: 600, color: 'var(--ds-teal)', marginBottom: '4px' }}>SMA (Equal Weights)</div>
          <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', color: 'var(--ds-text-secondary)', lineHeight: 1.55 }}>
            <li>Fixed box of last <code>k</code> values</li>
            <li>Abrupt drop when an outlier leaves</li>
            <li>Best to cancel known period <code>k = m</code></li>
          </ul>
        </div>
        <div style={{ background: 'var(--ds-bg-core)', padding: '0.9rem', borderRadius: '4px', borderTop: '3px solid var(--ds-amber)' }}>
          <div style={{ fontSize: '0.86rem', fontWeight: 600, color: 'var(--ds-amber)', marginBottom: '4px' }}>EMA (Geometric Decay)</div>
          <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', color: 'var(--ds-text-secondary)', lineHeight: 1.55 }}>
            <li>Infinite decaying memory: <code>α(1−α)^lag</code></li>
            <li>Zero cliff artifact after spikes</li>
            <li>O(1) streaming update in production</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
