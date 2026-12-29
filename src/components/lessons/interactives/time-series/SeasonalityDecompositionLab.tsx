'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Button, Slider, Tag } from '@carbon/react';
import {
  buildPolylinePath,
  computeClassicalDecomposition,
  scaleLinear,
  seededNoise,
} from './timeSeriesMath';

function MiniPanel({
  title,
  values,
  color,
  zeroLine,
}: {
  title: string;
  values: (number | null)[];
  color: string;
  zeroLine?: number;
}) {
  const valid = values.filter((v): v is number => v !== null);
  const minVal = valid.length ? Math.min(...valid) : 0;
  const maxVal = valid.length ? Math.max(...valid) : 1;
  const padY = (maxVal - minVal) * 0.16 || 0.5;
  const yMin = minVal - padY;
  const yMax = maxVal + padY;

  const width = 340;
  const height = 105;
  const pad = { top: 10, right: 12, bottom: 14, left: 40 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const path = buildPolylinePath(
    values.map((v, i) => ({
      x: scaleLinear(i, 0, Math.max(1, values.length - 1), pad.left, pad.left + plotW),
      y: v === null ? null : scaleLinear(v, yMin, yMax, pad.top + plotH, pad.top),
    }))
  );

  return (
    <div style={{ background: 'var(--ds-bg-core)', borderRadius: '4px', border: '1px solid var(--ds-border-subtle)', padding: '0.6rem 0.75rem' }}>
      <div style={{ fontSize: '0.75rem', fontWeight: 600, color, marginBottom: '4px', fontFamily: 'var(--ds-font-mono)' }}>
        {title}
      </div>
      <svg viewBox={`0 0 ${width} ${height}`} style={{ width: '100%', height: 'auto', display: 'block' }}>
        <text x={pad.left - 5} y={pad.top + 6} textAnchor="end" fontSize="9" fill="var(--ds-text-muted)" fontFamily="var(--ds-font-mono)">
          {maxVal.toFixed(1)}
        </text>
        <text x={pad.left - 5} y={pad.top + plotH} textAnchor="end" fontSize="9" fill="var(--ds-text-muted)" fontFamily="var(--ds-font-mono)">
          {minVal.toFixed(1)}
        </text>
        {zeroLine !== undefined && zeroLine >= yMin && zeroLine <= yMax && (
          <line
            x1={pad.left}
            y1={scaleLinear(zeroLine, yMin, yMax, pad.top + plotH, pad.top)}
            x2={pad.left + plotW}
            y2={scaleLinear(zeroLine, yMin, yMax, pad.top + plotH, pad.top)}
            stroke="var(--ds-border-subtle)"
            strokeDasharray="3 3"
          />
        )}
        <path d={path} fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

export function SeasonalityDecompositionLab() {
  const [model, setModel] = useState<'additive' | 'multiplicative'>('additive');
  const [period, setPeriod] = useState<number>(12);
  const [seasonAmp, setSeasonAmp] = useState<number>(18);
  const [noiseAmp, setNoiseAmp] = useState<number>(4);
  const [revealStage, setRevealStage] = useState<number>(4);
  const [isAnimating, setIsAnimating] = useState<boolean>(false);

  useEffect(() => {
    if (!isAnimating) return;
    const id = setInterval(() => {
      setRevealStage((prev) => {
        if (prev >= 4) {
          setIsAnimating(false);
          return 4;
        }
        return prev + 1;
      });
    }, 950);
    return () => clearInterval(id);
  }, [isAnimating]);

  const decomposition = useMemo(() => {
    const n = 48;
    const raw: number[] = [];
    for (let t = 0; t < n; t++) {
      const trend = 60 + 1.5 * t;
      const seasonWave = Math.sin((2 * Math.PI * t) / period);
      const noise = noiseAmp * seededNoise(t * 13 + 5);
      if (model === 'additive') {
        raw.push(trend + seasonAmp * seasonWave + noise);
      } else {
        const factor = 1 + (seasonAmp / 65) * seasonWave;
        raw.push(Math.max(5, trend * factor + noise));
      }
    }
    return computeClassicalDecomposition(raw, period, model);
  }, [model, period, seasonAmp, noiseAmp]);

  return (
    <div
      className="ds-glass-panel"
      style={{
        padding: '1.75rem',
        borderRadius: '4px',
        border: '1px solid var(--ds-border-subtle)',
        marginBottom: '2rem',
        background: 'var(--ds-bg-surface)',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '0.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <Tag type="green" size="md">Interactive Lab 4.5</Tag>
          <span style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--ds-text-primary)' }}>
            Classical Seasonal Decomposition (Y_t = T_t {model === 'additive' ? '+' : '×'} S_t {model === 'additive' ? '+' : '×'} R_t)
          </span>
        </div>
        <span style={{ fontSize: '0.75rem', fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-text-muted)' }}>
          F_T = {decomposition.trendStrength.toFixed(2)} | F_S = {decomposition.seasonalStrength.toFixed(2)}
        </span>
      </div>

      <p style={{ fontSize: '0.9rem', color: 'var(--ds-text-secondary)', marginBottom: '1rem', lineHeight: 1.5 }}>
        Toggle between <strong>Additive</strong> (constant seasonal swing) and <strong>Multiplicative</strong> (swing scales with trend), adjust period <code>m</code> and noise, and inspect how centered moving averages separate Trend, Seasonality, and Residuals.
      </p>

      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '1rem', alignItems: 'center' }}>
        <Button size="sm" kind={model === 'additive' ? 'primary' : 'tertiary'} onClick={() => setModel('additive')}>
          Additive: T + S + R
        </Button>
        <Button size="sm" kind={model === 'multiplicative' ? 'primary' : 'tertiary'} onClick={() => setModel('multiplicative')}>
          Multiplicative: T × S × R
        </Button>
        <Button
          size="sm"
          kind={isAnimating ? 'danger' : 'secondary'}
          onClick={() => {
            if (!isAnimating) setRevealStage(1);
            setIsAnimating((a) => !a);
          }}
        >
          {isAnimating ? 'Pause Reveal' : 'Animate Peel-Apart'}
        </Button>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '1rem',
          background: 'var(--ds-bg-core)',
          padding: '1rem 1.25rem',
          borderRadius: '4px',
          border: '1px solid var(--ds-border-subtle)',
          marginBottom: '1.25rem',
        }}
      >
        <Slider
          id="ts-decomp-period"
          labelText={`Seasonal Period m = ${period}`}
          min={4}
          max={12}
          step={2}
          value={period}
          onChange={(e) => typeof e.value === 'number' && setPeriod(e.value)}
        />
        <Slider
          id="ts-decomp-season"
          labelText={`Seasonal Amplitude (${seasonAmp})`}
          min={0}
          max={30}
          step={2}
          value={seasonAmp}
          onChange={(e) => typeof e.value === 'number' && setSeasonAmp(e.value)}
        />
        <Slider
          id="ts-decomp-noise"
          labelText={`Residual Noise (${noiseAmp})`}
          min={0}
          max={16}
          step={1}
          value={noiseAmp}
          onChange={(e) => typeof e.value === 'number' && setNoiseAmp(e.value)}
        />
      </div>

      {/* 2x2 Synchronized Panels */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '0.85rem', marginBottom: '1rem' }}>
        <div style={{ opacity: revealStage >= 1 ? 1 : 0.18, transition: 'opacity 0.45s ease' }}>
          <MiniPanel title="1. Observed Series (Y_t)" values={decomposition.observed} color="var(--ds-cyan)" />
        </div>
        <div style={{ opacity: revealStage >= 2 ? 1 : 0.18, transition: 'opacity 0.45s ease' }}>
          <MiniPanel title="2. Trend Component (T_t — Centered MA)" values={decomposition.trend} color="var(--ds-teal)" />
        </div>
        <div style={{ opacity: revealStage >= 3 ? 1 : 0.18, transition: 'opacity 0.45s ease' }}>
          <MiniPanel
            title={`3. Seasonal Component (S_t, period m=${period})`}
            values={decomposition.seasonal}
            color="var(--ds-purple)"
            zeroLine={model === 'additive' ? 0 : 1}
          />
        </div>
        <div style={{ opacity: revealStage >= 4 ? 1 : 0.18, transition: 'opacity 0.45s ease' }}>
          <MiniPanel
            title="4. Residual / Remainder (R_t)"
            values={decomposition.residual}
            color="var(--ds-amber)"
            zeroLine={model === 'additive' ? 0 : 1}
          />
        </div>
      </div>

      {/* Strength Indices */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.75rem' }}>
        <div style={{ background: 'var(--ds-bg-core)', padding: '0.75rem', borderRadius: '4px', border: '1px solid var(--ds-border-subtle)' }}>
          <div style={{ fontSize: '0.7rem', color: 'var(--ds-text-muted)', textTransform: 'uppercase' }}>Trend Strength (F_T)</div>
          <div style={{ fontSize: '1.25rem', fontWeight: 700, fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-teal)' }}>
            {(decomposition.trendStrength * 100).toFixed(1)}%
          </div>
          <div style={{ fontSize: '0.72rem', color: 'var(--ds-text-muted)' }}>1 − Var(R) / Var(T + R)</div>
        </div>
        <div style={{ background: 'var(--ds-bg-core)', padding: '0.75rem', borderRadius: '4px', border: '1px solid var(--ds-border-subtle)' }}>
          <div style={{ fontSize: '0.7rem', color: 'var(--ds-text-muted)', textTransform: 'uppercase' }}>Seasonal Strength (F_S)</div>
          <div style={{ fontSize: '1.25rem', fontWeight: 700, fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-purple)' }}>
            {(decomposition.seasonalStrength * 100).toFixed(1)}%
          </div>
          <div style={{ fontSize: '0.72rem', color: 'var(--ds-text-muted)' }}>1 − Var(R) / Var(S + R)</div>
        </div>
      </div>
    </div>
  );
}
