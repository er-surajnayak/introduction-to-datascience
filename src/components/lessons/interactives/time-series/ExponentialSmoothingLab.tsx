'use client';

import React, { useMemo, useState } from 'react';
import { Button, Slider, Tag } from '@carbon/react';
import {
  buildPolylinePath,
  computeHoltLinear,
  computeSES,
  scaleLinear,
} from './timeSeriesMath';

const SMOOTH_SERIES: Record<'flat' | 'trending', { label: string; unit: string; values: number[] }> = {
  flat: {
    label: 'Stationary Inventory Demand',
    unit: 'units',
    values: [102, 98, 105, 100, 96, 108, 104, 99, 103, 107, 101, 97, 106, 102, 100, 105, 103, 98],
  },
  trending: {
    label: 'Growing SaaS Active Users',
    unit: 'k users',
    values: [42, 46, 49, 53, 55, 60, 64, 67, 72, 76, 80, 85, 88, 93, 98, 101, 107, 112],
  },
};

export function ExponentialSmoothingLab() {
  const [seriesKey, setSeriesKey] = useState<'flat' | 'trending'>('trending');
  const [method, setMethod] = useState<'ses' | 'holt'>('holt');
  const [alpha, setAlpha] = useState<number>(0.45);
  const [beta, setBeta] = useState<number>(0.3);
  const [horizon, setHorizon] = useState<number>(5);

  const ds = SMOOTH_SERIES[seriesKey];
  const values = ds.values;

  const result = useMemo(() => {
    return method === 'ses'
      ? computeSES(values, alpha, horizon)
      : computeHoltLinear(values, alpha, beta, horizon);
  }, [values, method, alpha, beta, horizon]);

  const totalLen = values.length + horizon;
  const allVals = [
    ...values,
    ...result.fitted,
    ...result.forecasts.map((f) => f + result.rmse),
    ...result.forecasts.map((f) => f - result.rmse),
  ];
  const minVal = Math.min(...allVals);
  const maxVal = Math.max(...allVals);
  const yMin = minVal - (maxVal - minVal) * 0.08;
  const yMax = maxVal + (maxVal - minVal) * 0.08;

  const width = 720;
  const height = 250;
  const pad = { top: 20, right: 24, bottom: 32, left: 52 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const xOf = (i: number) => scaleLinear(i, 0, totalLen - 1, pad.left, pad.left + plotW);
  const yOf = (v: number) => scaleLinear(v, yMin, yMax, pad.top + plotH, pad.top);

  const actualPath = buildPolylinePath(values.map((v, i) => ({ x: xOf(i), y: yOf(v) })));
  const fittedPath = buildPolylinePath(result.fitted.map((v, i) => ({ x: xOf(i), y: yOf(v) })));
  const forecastPoints = [
    { x: xOf(values.length - 1), y: yOf(result.levels[result.levels.length - 1]) },
    ...result.forecasts.map((f, h) => ({ x: xOf(values.length + h), y: yOf(f) })),
  ];
  const forecastPath = buildPolylinePath(forecastPoints);
  const upperBandPath = buildPolylinePath([
    { x: xOf(values.length - 1), y: yOf(result.levels[result.levels.length - 1]) },
    ...result.forecasts.map((f, h) => ({ x: xOf(values.length + h), y: yOf(f + result.rmse * Math.sqrt(h + 1)) })),
  ]);
  const lowerBandPath = buildPolylinePath([
    { x: xOf(values.length - 1), y: yOf(result.levels[result.levels.length - 1]) },
    ...result.forecasts.map((f, h) => ({ x: xOf(values.length + h), y: yOf(f - result.rmse * Math.sqrt(h + 1)) })),
  ]);

  const splitX = xOf(values.length - 1);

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
          <Tag type="purple" size="md">Interactive Lab 4.4</Tag>
          <span style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--ds-text-primary)' }}>
            Exponential Smoothing Forecaster (SES vs. Holt&apos;s Linear Trend)
          </span>
        </div>
        <span style={{ fontSize: '0.75rem', fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-text-muted)' }}>
          RMSE: {result.rmse.toFixed(2)} | MAPE: {result.mape.toFixed(1)}%
        </span>
      </div>

      <p style={{ fontSize: '0.9rem', color: 'var(--ds-text-secondary)', marginBottom: '1rem', lineHeight: 1.5 }}>
        Compare <strong>Simple Exponential Smoothing (SES)</strong> against <strong>Holt&apos;s Double Exponential Smoothing</strong>. On trending data, SES produces a flat forecast that falls behind—enable Holt&apos;s trend parameter <code>β</code> to project slope forward.
      </p>

      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '0.75rem' }}>
        <Button size="sm" kind={seriesKey === 'trending' ? 'primary' : 'tertiary'} onClick={() => setSeriesKey('trending')}>
          {SMOOTH_SERIES.trending.label}
        </Button>
        <Button size="sm" kind={seriesKey === 'flat' ? 'primary' : 'tertiary'} onClick={() => setSeriesKey('flat')}>
          {SMOOTH_SERIES.flat.label}
        </Button>
      </div>

      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '1rem' }}>
        <Button size="sm" kind={method === 'ses' ? 'secondary' : 'ghost'} onClick={() => setMethod('ses')}>
          Simple (SES)
        </Button>
        <Button size="sm" kind={method === 'holt' ? 'secondary' : 'ghost'} onClick={() => setMethod('holt')}>
          Holt&apos;s Linear Trend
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
          id="ts-es-alpha"
          labelText={`Level Smoothing α = ${alpha.toFixed(2)}`}
          min={0.05}
          max={0.95}
          step={0.05}
          value={alpha}
          onChange={(e) => typeof e.value === 'number' && setAlpha(Number(e.value.toFixed(2)))}
        />
        <Slider
          id="ts-es-beta"
          labelText={`Trend Smoothing β = ${beta.toFixed(2)}`}
          min={0.05}
          max={0.95}
          step={0.05}
          value={beta}
          disabled={method === 'ses'}
          onChange={(e) => typeof e.value === 'number' && setBeta(Number(e.value.toFixed(2)))}
        />
        <Slider
          id="ts-es-horizon"
          labelText={`Forecast Horizon h = ${horizon}`}
          min={1}
          max={8}
          step={1}
          value={horizon}
          onChange={(e) => typeof e.value === 'number' && setHorizon(e.value)}
        />
      </div>

      {/* Chart */}
      <div style={{ background: 'var(--ds-bg-core)', borderRadius: '4px', border: '1px solid var(--ds-border-subtle)', padding: '0.75rem', overflowX: 'auto', marginBottom: '1rem' }}>
        <svg viewBox={`0 0 ${width} ${height}`} style={{ width: '100%', height: 'auto', display: 'block' }}>
          {[0, 0.25, 0.5, 0.75, 1].map((t) => {
            const y = pad.top + t * plotH;
            const val = yMax - t * (yMax - yMin);
            return (
              <g key={t}>
                <line x1={pad.left} y1={y} x2={pad.left + plotW} y2={y} stroke="var(--ds-border-subtle)" strokeDasharray="3 4" />
                <text x={pad.left - 8} y={y + 4} textAnchor="end" fontSize="10" fill="var(--ds-text-muted)" fontFamily="var(--ds-font-mono)">
                  {val.toFixed(0)}
                </text>
              </g>
            );
          })}

          {/* Forecast cutoff */}
          <line x1={splitX} y1={pad.top} x2={splitX} y2={pad.top + plotH} stroke="var(--ds-text-muted)" strokeDasharray="4 4" />
          <text x={splitX + 6} y={pad.top + 12} fontSize="10" fill="var(--ds-text-muted)" fontFamily="var(--ds-font-mono)">
            Forecast →
          </text>

          <path d={upperBandPath} fill="none" stroke="var(--ds-purple)" strokeWidth="1" strokeDasharray="3 3" opacity="0.7" />
          <path d={lowerBandPath} fill="none" stroke="var(--ds-purple)" strokeWidth="1" strokeDasharray="3 3" opacity="0.7" />
          <path d={actualPath} fill="none" stroke="var(--ds-cyan)" strokeWidth="2.2" />
          <path d={fittedPath} fill="none" stroke="var(--ds-teal)" strokeWidth="2" strokeDasharray="5 3" />
          <path d={forecastPath} fill="none" stroke="var(--ds-amber)" strokeWidth="2.6" />

          {result.forecasts.map((f, h) => (
            <circle key={h} cx={xOf(values.length + h)} cy={yOf(f)} r={4} fill="var(--ds-amber)" />
          ))}
        </svg>
        <div style={{ display: 'flex', gap: '1.25rem', fontSize: '0.75rem', color: 'var(--ds-text-muted)', marginTop: '0.5rem', flexWrap: 'wrap' }}>
          <span style={{ color: 'var(--ds-cyan)' }}>━━ Actual ({ds.unit})</span>
          <span style={{ color: 'var(--ds-teal)' }}>┅┅ One-Step Fitted</span>
          <span style={{ color: 'var(--ds-amber)' }}>━━ {horizon}-Step Forecast</span>
          <span style={{ color: 'var(--ds-purple)' }}>┅┅ ±√h·RMSE Band</span>
        </div>
      </div>

      {/* Metrics & Forecast Preview */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '0.75rem', marginBottom: '0.75rem' }}>
        <div style={{ background: 'var(--ds-bg-core)', padding: '0.75rem', borderRadius: '4px', border: '1px solid var(--ds-border-subtle)' }}>
          <div style={{ fontSize: '0.7rem', color: 'var(--ds-text-muted)', textTransform: 'uppercase' }}>RMSE</div>
          <div style={{ fontSize: '1.25rem', fontWeight: 700, fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-cyan)' }}>
            {result.rmse.toFixed(2)} {ds.unit}
          </div>
        </div>
        <div style={{ background: 'var(--ds-bg-core)', padding: '0.75rem', borderRadius: '4px', border: '1px solid var(--ds-border-subtle)' }}>
          <div style={{ fontSize: '0.7rem', color: 'var(--ds-text-muted)', textTransform: 'uppercase' }}>MAE</div>
          <div style={{ fontSize: '1.25rem', fontWeight: 700, fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-teal)' }}>
            {result.mae.toFixed(2)} {ds.unit}
          </div>
        </div>
        <div style={{ background: 'var(--ds-bg-core)', padding: '0.75rem', borderRadius: '4px', border: '1px solid var(--ds-border-subtle)' }}>
          <div style={{ fontSize: '0.7rem', color: 'var(--ds-text-muted)', textTransform: 'uppercase' }}>Final Level / Slope</div>
          <div style={{ fontSize: '1.05rem', fontWeight: 600, fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-amber)' }}>
            {result.levels[result.levels.length - 1].toFixed(1)} / {result.trends[result.trends.length - 1].toFixed(2)}
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', fontSize: '0.75rem', fontFamily: 'var(--ds-font-mono)' }}>
        {result.forecasts.map((f, h) => (
          <span
            key={h}
            style={{
              padding: '4px 8px',
              borderRadius: '3px',
              background: 'var(--ds-bg-core)',
              border: '1px solid var(--ds-border-subtle)',
              color: 'var(--ds-text-primary)',
            }}
          >
            t+{h + 1}: <strong>{f.toFixed(1)}</strong>
          </span>
        ))}
      </div>
    </div>
  );
}
