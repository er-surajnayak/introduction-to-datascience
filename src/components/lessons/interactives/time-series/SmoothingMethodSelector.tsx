'use client';

import React, { useState } from 'react';
import { Button, Tag } from '@carbon/react';

export function SmoothingMethodSelector() {
  const [hasTrend, setHasTrend] = useState(true);
  const [hasSeason, setHasSeason] = useState(false);

  const model = !hasTrend && !hasSeason
    ? {
        name: 'Simple Exponential Smoothing (SES)',
        params: 'α (level)',
        shape: 'M 10 55 L 70 40 L 130 40 L 190 40',
        code: 'SimpleExpSmoothing(train).fit()',
        why: 'No slope or repeating cycle — forecasts project a flat level forward.',
        color: 'var(--ds-cyan)',
      }
    : hasTrend && !hasSeason
    ? {
        name: "Holt's Linear Trend (Double ES)",
        params: 'α (level) + β (trend)',
        shape: 'M 10 68 L 70 50 L 130 32 L 190 14',
        code: 'Holt(train, damped_trend=True).fit()',
        why: 'Tracks level + slope to project growing/falling demand cleanly.',
        color: 'var(--ds-teal)',
      }
    : {
        name: 'Holt-Winters (Triple ES)',
        params: hasTrend ? 'α (level) + β (trend) + γ (season)' : 'α (level) + γ (season)',
        shape: hasTrend
          ? 'M 10 68 L 35 48 L 60 60 L 90 36 L 120 48 L 150 22 L 180 34'
          : 'M 10 58 L 35 28 L 60 58 L 90 28 L 120 58 L 150 28 L 180 58',
        code: `ExponentialSmoothing(train, trend=${hasTrend ? '"add"' : 'None'}, seasonal="add", seasonal_periods=m).fit()`,
        why: 'Captures repeating seasonal peaks alongside level' + (hasTrend ? ' and slope.' : '.'),
        color: 'var(--ds-purple)',
      };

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
        <Tag type="cyan" size="sm">Visual Guide 4.4B</Tag>
        <span style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--ds-text-primary)' }}>
          Which Exponential Smoothing Model Should I Pick?
        </span>
      </div>

      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '1rem' }}>
        <Button size="sm" kind={hasTrend ? 'primary' : 'tertiary'} onClick={() => setHasTrend((v) => !v)}>
          Has Trend? {hasTrend ? 'YES' : 'NO'}
        </Button>
        <Button size="sm" kind={hasSeason ? 'primary' : 'tertiary'} onClick={() => setHasSeason((v) => !v)}>
          Has Seasonality? {hasSeason ? 'YES' : 'NO'}
        </Button>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
          gap: '1rem',
          alignItems: 'center',
          background: 'var(--ds-bg-core)',
          padding: '1rem',
          borderRadius: '4px',
          borderLeft: `4px solid ${model.color}`,
        }}
      >
        <div>
          <div style={{ fontSize: '0.72rem', fontFamily: 'var(--ds-font-mono)', color: model.color, marginBottom: '2px' }}>
            Parameters: {model.params}
          </div>
          <div style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--ds-text-primary)', marginBottom: '6px' }}>
            {model.name}
          </div>
          <div style={{ fontSize: '0.82rem', color: 'var(--ds-text-secondary)', marginBottom: '8px' }}>
            {model.why}
          </div>
          <code style={{ fontSize: '0.75rem', fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-cyan)' }}>
            {model.code}
          </code>
        </div>
        <svg viewBox="0 0 200 80" style={{ width: '100%', maxWidth: '240px', height: 'auto', justifySelf: 'center' }}>
          <line x1="10" y1="72" x2="190" y2="72" stroke="var(--ds-border-subtle)" />
          <line x1="70" y1="10" x2="70" y2="72" stroke="var(--ds-text-muted)" strokeDasharray="3 3" />
          <path d={model.shape} fill="none" stroke={model.color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <text x="130" y="70" fontSize="8" fill="var(--ds-text-muted)" fontFamily="var(--ds-font-mono)" textAnchor="middle">
            forecast →
          </text>
        </svg>
      </div>
    </div>
  );
}
