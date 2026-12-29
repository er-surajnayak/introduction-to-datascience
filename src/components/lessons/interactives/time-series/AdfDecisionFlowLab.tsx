'use client';

import React, { useState } from 'react';
import { Button, Tag } from '@carbon/react';

type ScenarioKey = 'random-walk' | 'exponential' | 'seasonal' | 'white-noise';

const SCENARIOS: Record<
  ScenarioKey,
  {
    name: string;
    adfStat: string;
    pVal: string;
    steps: { check: string; result: string; ok: boolean }[];
    fix: string;
    code: string;
  }
> = {
  'random-walk': {
    name: 'Random Walk (Stock Price)',
    adfStat: '-1.41',
    pVal: '0.58',
    steps: [
      { check: '1. Variance Constant?', result: 'No — spread drifts slightly', ok: false },
      { check: '2. Flat Rolling Mean?', result: 'No — stochastic wander', ok: false },
      { check: '3. ADF p < 0.05?', result: 'No (p = 0.58 ≥ 0.05 → unit root)', ok: false },
    ],
    fix: 'Apply first differencing: d = 1',
    code: 'y_stat = y.diff().dropna()',
  },
  exponential: {
    name: 'Exponential Revenue (Fan Shape)',
    adfStat: '+0.85',
    pVal: '0.99',
    steps: [
      { check: '1. Variance Constant?', result: 'No — swings double with level', ok: false },
      { check: '2. Flat Rolling Mean?', result: 'No — curved upward drift', ok: false },
      { check: '3. ADF p < 0.05?', result: 'No (p = 0.99 → non-stationary)', ok: false },
    ],
    fix: 'Variance first (log), then mean (diff)',
    code: 'y_stat = np.log(y).diff().dropna()',
  },
  seasonal: {
    name: 'Flat Seasonal Wave (m = 12)',
    adfStat: '-2.12',
    pVal: '0.24',
    steps: [
      { check: '1. Variance Constant?', result: 'Yes — constant amplitude', ok: true },
      { check: '2. Flat Rolling Mean?', result: 'No — shifts every summer/winter', ok: false },
      { check: '3. ADF p < 0.05?', result: 'No (periodic mean shifts)', ok: false },
    ],
    fix: 'Apply seasonal differencing: Δ₁₂y_t = y_t − y_{t−12}',
    code: 'y_stat = y.diff(12).dropna()',
  },
  'white-noise': {
    name: 'White Noise (Sensor Residuals)',
    adfStat: '-12.40',
    pVal: '0.0001',
    steps: [
      { check: '1. Variance Constant?', result: 'Yes — flat ±1σ band', ok: true },
      { check: '2. Flat Rolling Mean?', result: 'Yes — centered at 0', ok: true },
      { check: '3. ADF p < 0.05?', result: 'Yes (reject H₀ → stationary!)', ok: true },
    ],
    fix: 'No transform needed — avoid over-differencing!',
    code: 'y_stat = y  # Ready for ARMA / diagnostics',
  },
};

export function AdfDecisionFlowLab() {
  const [scenario, setScenario] = useState<ScenarioKey>('exponential');
  const s = SCENARIOS[scenario];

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
          <Tag type="green" size="sm">Visual Guide 4.2B</Tag>
          <span style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--ds-text-primary)' }}>
            ADF Stationarity Checklist &amp; Transform Recipe
          </span>
        </div>
        <span style={{ fontSize: '0.72rem', fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-text-muted)' }}>
          ADF = {s.adfStat} | p = {s.pVal}
        </span>
      </div>

      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '1rem' }}>
        {(Object.keys(SCENARIOS) as ScenarioKey[]).map((key) => (
          <Button key={key} size="sm" kind={scenario === key ? 'primary' : 'tertiary'} onClick={() => setScenario(key)}>
            {SCENARIOS[key].name}
          </Button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '0.75rem', marginBottom: '1rem' }}>
        {s.steps.map((st) => (
          <div
            key={st.check}
            style={{
              padding: '0.75rem',
              borderRadius: '4px',
              background: 'var(--ds-bg-core)',
              borderTop: `3px solid ${st.ok ? 'var(--ds-emerald)' : 'var(--ds-amber)'}`,
              transition: 'all 0.25s ease',
            }}
          >
            <div style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--ds-text-primary)', marginBottom: '4px' }}>
              {st.check}
            </div>
            <div style={{ fontSize: '0.76rem', color: st.ok ? 'var(--ds-emerald)' : 'var(--ds-amber)' }}>
              {st.result}
            </div>
          </div>
        ))}
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '8px',
          padding: '0.75rem 1rem',
          borderRadius: '4px',
          background: 'var(--ds-bg-core)',
          borderLeft: '3px solid var(--ds-cyan)',
        }}
      >
        <div style={{ fontSize: '0.84rem', color: 'var(--ds-text-primary)' }}>
          <strong>Recommended Action:</strong> {s.fix}
        </div>
        <code style={{ fontSize: '0.8rem', fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-cyan)' }}>
          {s.code}
        </code>
      </div>
    </div>
  );
}
