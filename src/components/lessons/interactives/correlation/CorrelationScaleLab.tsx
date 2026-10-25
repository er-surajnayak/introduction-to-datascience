'use client';

import React, { useState } from 'react';
import { Slider, Tag, Button } from '@carbon/react';
import { correlationStrengthLabel } from '@/lib/correlationStats';

const BENCHMARKS = [
  { val: 1.0, label: '+1.0 Perfect Positive' },
  { val: 0.8, label: '+0.8 Strong Positive' },
  { val: 0.3, label: '+0.3 Weak Positive' },
  { val: 0.0, label: '0.0 No Linear' },
  { val: -0.3, label: '-0.3 Weak Negative' },
  { val: -0.8, label: '-0.8 Strong Negative' },
  { val: -1.0, label: '-1.0 Perfect Negative' },
];

export function CorrelationScaleLab() {
  const [rValue, setRValue] = useState<number>(0.6);

  const info = correlationStrengthLabel(rValue);

  return (
    <div
      className="ds-glass-panel"
      style={{
        padding: '2rem',
        borderRadius: '4px',
        border: '1px solid var(--ds-border-subtle)',
        marginBottom: '2rem',
        background: 'var(--ds-bg-surface)',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Tag type="teal" size="md">Section 3.4.4</Tag>
          <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--ds-text-primary)' }}>
            Interactive Correlation Scale: Understanding the Coefficient Range [-1, +1]
          </span>
        </div>
        <span style={{ fontSize: '0.75rem', fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-text-muted)' }}>
          Sample r &isin; [-1.0, +1.0] | Population &rho; &isin; [-1.0, +1.0]
        </span>
      </div>

      <p style={{ fontSize: '0.9375rem', color: 'var(--ds-text-secondary)', lineHeight: 1.5, marginBottom: '1.5rem' }}>
        Drag the Carbon Slider across the mathematical spectrum from -1.0 to +1.0. Observe how the sign dictates direction while the absolute magnitude governs linear strength.
      </p>

      {/* Slider Control */}
      <div style={{ background: 'var(--ds-bg-core)', padding: '1.5rem', borderRadius: '4px', border: '1px solid var(--ds-border-subtle)', marginBottom: '1.5rem' }}>
        <Slider
          id="correlation-scale-slider"
          labelText="Selected Pearson Correlation Coefficient (r)"
          min={-1.0}
          max={1.0}
          step={0.05}
          value={rValue}
          onChange={(e) => {
            if (typeof e.value === 'number') {
              setRValue(parseFloat(e.value.toFixed(2)));
            }
          }}
        />

        {/* Quick Benchmark Buttons */}
        <div style={{ marginTop: '1rem' }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--ds-text-muted)', marginBottom: '6px' }}>
            Jump to Standard Convention Benchmarks:
          </div>
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {BENCHMARKS.map((b) => (
              <Button
                key={b.val}
                size="sm"
                kind={Math.abs(rValue - b.val) < 0.01 ? 'primary' : 'ghost'}
                onClick={() => setRValue(b.val)}
                style={{ fontSize: '0.75rem' }}
              >
                {b.label}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Live Metrics Dashboard */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1rem',
          marginBottom: '1.5rem',
        }}
      >
        <div style={{ background: 'var(--ds-bg-core)', padding: '1rem', borderRadius: '4px', border: '1px solid var(--ds-border-subtle)' }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--ds-text-muted)', textTransform: 'uppercase' }}>Selected Coefficient (r)</div>
          <div style={{ fontSize: '1.75rem', fontWeight: 700, fontFamily: 'var(--ds-font-mono)', color: rValue > 0 ? 'var(--ds-teal)' : rValue < 0 ? 'var(--ds-magenta)' : 'var(--ds-text-primary)' }}>
            {rValue > 0 ? `+${rValue.toFixed(2)}` : rValue.toFixed(2)}
          </div>
        </div>

        <div style={{ background: 'var(--ds-bg-core)', padding: '1rem', borderRadius: '4px', border: '1px solid var(--ds-border-subtle)' }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--ds-text-muted)', textTransform: 'uppercase' }}>Absolute Magnitude |r|</div>
          <div style={{ fontSize: '1.75rem', fontWeight: 700, fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-blue)' }}>
            {Math.abs(rValue).toFixed(2)}
          </div>
          <div style={{ fontSize: '0.6875rem', color: 'var(--ds-text-muted)' }}>Governs linear association strength</div>
        </div>

        <div style={{ background: 'var(--ds-bg-core)', padding: '1rem', borderRadius: '4px', border: '1px solid var(--ds-border-subtle)' }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--ds-text-muted)', textTransform: 'uppercase' }}>Direction</div>
          <div style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--ds-text-primary)', textTransform: 'capitalize', marginTop: '4px' }}>
            {info.direction}
          </div>
          <div style={{ fontSize: '0.6875rem', color: 'var(--ds-text-muted)' }}>
            {rValue > 0 ? 'Y rises as X rises' : rValue < 0 ? 'Y falls as X rises' : 'No linear slope'}
          </div>
        </div>

        <div style={{ background: 'var(--ds-bg-core)', padding: '1rem', borderRadius: '4px', border: '1px solid var(--ds-border-subtle)' }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--ds-text-muted)', textTransform: 'uppercase' }}>Convention Strength</div>
          <div style={{ marginTop: '6px' }}>
            <Tag type={info.strength === 'perfect' || info.strength === 'strong' ? 'green' : info.strength === 'moderate' ? 'blue' : 'gray'}>
              {info.strength.toUpperCase()}
            </Tag>
          </div>
        </div>
      </div>

      {/* Pedagogical Note Alert */}
      <div
        style={{
          padding: '1.25rem',
          background: 'var(--ds-bg-core)',
          borderRadius: '4px',
          borderLeft: '4px solid var(--ds-purple)',
        }}
      >
        <div style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--ds-text-primary)', marginBottom: '4px' }}>
          Educational Clarification on Benchmark Labels:
        </div>
        <p style={{ fontSize: '0.8125rem', color: 'var(--ds-text-secondary)', lineHeight: 1.5, margin: 0 }}>
          Strength thresholds (e.g., &quot;0.8 is strong, 0.3 is weak&quot;) are <em>illustrative domain conventions</em>, not universal natural laws.
          In particle physics or precision manufacturing, r = 0.80 may be considered unacceptably noisy; in sociology or educational psychology, r = 0.35 can represent a groundbreaking finding.
          Furthermore, this interactive scale is an <strong>interpretation tool</strong>—moving the slider demonstrates mathematical meaning, rather than calculating correlation from empirical observations.
        </p>
      </div>
    </div>
  );
}
