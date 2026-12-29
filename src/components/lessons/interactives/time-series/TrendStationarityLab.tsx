'use client';

import React, { useMemo, useState } from 'react';
import { Button, Slider, Tag } from '@carbon/react';
import {
  buildPolylinePath,
  computeRollingStd,
  computeSMA,
  differenceSeries,
  mean,
  scaleLinear,
  seededNoise,
  variance,
} from './timeSeriesMath';

export function TrendStationarityLab() {
  const [slope, setSlope] = useState<number>(1.2);
  const [seasonAmp, setSeasonAmp] = useState<number>(6);
  const [noiseLevel, setNoiseLevel] = useState<number>(3);
  const [diffOrder, setDiffOrder] = useState<number>(0);
  const [useLog, setUseLog] = useState<boolean>(false);
  const [rollWindow, setRollWindow] = useState<number>(7);

  const { series, rollMean, rollStd, meanShift, varRatio, isApproxStationary } = useMemo(() => {
    const n = 48;
    const base: number[] = [];
    for (let t = 0; t < n; t++) {
      const heteroscedasticScale = useLog ? 1 + t * 0.035 : 1;
      const val =
        50 +
        slope * t +
        seasonAmp * Math.sin((2 * Math.PI * t) / 12) +
        noiseLevel * heteroscedasticScale * seededNoise(t * 7 + 3);
      base.push(Math.max(1, val));
    }

    const transformed = useLog ? base.map((v) => Math.log(v)) : base;
    const finalSeries = diffOrder > 0 ? differenceSeries(transformed, diffOrder) : transformed;

    const rMean = computeSMA(finalSeries, rollWindow);
    const rStd = computeRollingStd(finalSeries, rollWindow);

    const mid = Math.floor(finalSeries.length / 2);
    const firstHalf = finalSeries.slice(0, mid);
    const secondHalf = finalSeries.slice(mid);
    const m1 = mean(firstHalf);
    const m2 = mean(secondHalf);
    const v1 = Math.max(1e-6, variance(firstHalf, true));
    const v2 = Math.max(1e-6, variance(secondHalf, true));
    const overallStd = Math.max(1e-6, Math.sqrt(variance(finalSeries, true)));

    const shift = Math.abs(m2 - m1) / overallStd;
    const ratio = v2 / v1;
    const stationary = shift < 0.45 && ratio > 0.45 && ratio < 2.2;

    return {
      series: finalSeries,
      rollMean: rMean,
      rollStd: rStd,
      meanShift: shift,
      varRatio: ratio,
      isApproxStationary: stationary,
    };
  }, [slope, seasonAmp, noiseLevel, diffOrder, useLog, rollWindow]);

  const width = 720;
  const height = 250;
  const pad = { top: 20, right: 24, bottom: 32, left: 54 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const minVal = Math.min(...series);
  const maxVal = Math.max(...series);
  const margin = (maxVal - minVal) * 0.16 || 1;
  const yMin = minVal - margin;
  const yMax = maxVal + margin;

  const xOf = (i: number) => scaleLinear(i, 0, Math.max(1, series.length - 1), pad.left, pad.left + plotW);
  const yOf = (v: number) => scaleLinear(v, yMin, yMax, pad.top + plotH, pad.top);

  const seriesPath = buildPolylinePath(series.map((v, i) => ({ x: xOf(i), y: yOf(v) })));
  const meanPath = buildPolylinePath(rollMean.map((v, i) => ({ x: xOf(i), y: v === null ? null : yOf(v) })));
  const upperBandPath = buildPolylinePath(
    rollMean.map((v, i) => ({
      x: xOf(i),
      y: v === null || rollStd[i] === null ? null : yOf(v + (rollStd[i] ?? 0)),
    }))
  );
  const lowerBandPath = buildPolylinePath(
    rollMean.map((v, i) => ({
      x: xOf(i),
      y: v === null || rollStd[i] === null ? null : yOf(v - (rollStd[i] ?? 0)),
    }))
  );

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
          <Tag type="teal" size="md">Interactive Lab 4.2</Tag>
          <span style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--ds-text-primary)' }}>
            Trend, Variance &amp; Stationarity Diagnostic Lab
          </span>
        </div>
        <Tag type={isApproxStationary ? 'green' : 'magenta'} size="sm">
          {isApproxStationary ? 'Approx. Weakly Stationary' : 'Non-Stationary Drift'}
        </Tag>
      </div>

      <p style={{ fontSize: '0.9rem', color: 'var(--ds-text-secondary)', marginBottom: '1.25rem', lineHeight: 1.5 }}>
        Adjust trend slope, seasonality, and noise to break stationarity, then apply <strong>log transform</strong> and <strong>differencing (d = 1, 2)</strong> to watch the rolling mean and ±1σ band flatten out.
      </p>

      {/* Sliders */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '1rem',
          background: 'var(--ds-bg-core)',
          padding: '1rem 1.25rem',
          borderRadius: '4px',
          border: '1px solid var(--ds-border-subtle)',
          marginBottom: '1rem',
        }}
      >
        <Slider
          id="ts-stat-slope"
          labelText={`Trend Slope (${slope.toFixed(1)})`}
          min={-2.0}
          max={2.5}
          step={0.1}
          value={slope}
          onChange={(e) => typeof e.value === 'number' && setSlope(Number(e.value.toFixed(1)))}
        />
        <Slider
          id="ts-stat-season"
          labelText={`Seasonal Amplitude (${seasonAmp})`}
          min={0}
          max={16}
          step={1}
          value={seasonAmp}
          onChange={(e) => typeof e.value === 'number' && setSeasonAmp(e.value)}
        />
        <Slider
          id="ts-stat-noise"
          labelText={`Noise Level (${noiseLevel})`}
          min={0}
          max={12}
          step={1}
          value={noiseLevel}
          onChange={(e) => typeof e.value === 'number' && setNoiseLevel(e.value)}
        />
        <Slider
          id="ts-stat-window"
          labelText={`Rolling Window (${rollWindow})`}
          min={3}
          max={14}
          step={1}
          value={rollWindow}
          onChange={(e) => typeof e.value === 'number' && setRollWindow(e.value)}
        />
      </div>

      {/* Transforms */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center', marginBottom: '1.25rem' }}>
        <span style={{ fontSize: '0.8rem', color: 'var(--ds-text-muted)' }}>Differencing Order:</span>
        {[0, 1, 2].map((d) => (
          <Button key={d} size="sm" kind={diffOrder === d ? 'primary' : 'tertiary'} onClick={() => setDiffOrder(d)}>
            d = {d}
          </Button>
        ))}
        <Button size="sm" kind={useLog ? 'secondary' : 'ghost'} onClick={() => setUseLog((v) => !v)}>
          {useLog ? 'Log Transform: ON' : 'Log Transform: OFF'}
        </Button>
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
                  {val.toFixed(1)}
                </text>
              </g>
            );
          })}

          <path d={upperBandPath} fill="none" stroke="var(--ds-purple)" strokeWidth="1.2" strokeDasharray="4 4" opacity="0.7" />
          <path d={lowerBandPath} fill="none" stroke="var(--ds-purple)" strokeWidth="1.2" strokeDasharray="4 4" opacity="0.7" />
          <path d={seriesPath} fill="none" stroke="var(--ds-cyan)" strokeWidth="2" />
          <path d={meanPath} fill="none" stroke="var(--ds-amber)" strokeWidth="2.4" />
        </svg>
        <div style={{ display: 'flex', gap: '1rem', fontSize: '0.75rem', color: 'var(--ds-text-muted)', marginTop: '0.5rem', flexWrap: 'wrap' }}>
          <span style={{ color: 'var(--ds-cyan)' }}>━━ Transformed Series</span>
          <span style={{ color: 'var(--ds-amber)' }}>━━ Rolling Mean ({rollWindow})</span>
          <span style={{ color: 'var(--ds-purple)' }}>┅┅ Rolling ±1σ Band</span>
        </div>
      </div>

      {/* Diagnostics */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '0.75rem' }}>
        <div style={{ background: 'var(--ds-bg-core)', padding: '0.75rem', borderRadius: '4px', border: '1px solid var(--ds-border-subtle)' }}>
          <div style={{ fontSize: '0.7rem', color: 'var(--ds-text-muted)', textTransform: 'uppercase' }}>Split-Half Mean Shift</div>
          <div style={{ fontSize: '1.25rem', fontWeight: 700, fontFamily: 'var(--ds-font-mono)', color: meanShift < 0.45 ? 'var(--ds-emerald)' : 'var(--ds-amber)' }}>
            {meanShift.toFixed(2)} σ
          </div>
          <div style={{ fontSize: '0.72rem', color: 'var(--ds-text-muted)' }}>Target &lt; 0.45 σ for flat mean</div>
        </div>
        <div style={{ background: 'var(--ds-bg-core)', padding: '0.75rem', borderRadius: '4px', border: '1px solid var(--ds-border-subtle)' }}>
          <div style={{ fontSize: '0.7rem', color: 'var(--ds-text-muted)', textTransform: 'uppercase' }}>Variance Ratio (H2/H1)</div>
          <div style={{ fontSize: '1.25rem', fontWeight: 700, fontFamily: 'var(--ds-font-mono)', color: varRatio > 0.45 && varRatio < 2.2 ? 'var(--ds-emerald)' : 'var(--ds-amber)' }}>
            {varRatio.toFixed(2)}×
          </div>
          <div style={{ fontSize: '0.72rem', color: 'var(--ds-text-muted)' }}>Target near 1.00× (homoscedastic)</div>
        </div>
        <div style={{ background: 'var(--ds-bg-core)', padding: '0.75rem', borderRadius: '4px', border: '1px solid var(--ds-border-subtle)' }}>
          <div style={{ fontSize: '0.7rem', color: 'var(--ds-text-muted)', textTransform: 'uppercase' }}>Active Transform</div>
          <div style={{ fontSize: '1rem', fontWeight: 600, fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-cyan)' }}>
            Δ^{diffOrder}({useLog ? 'ln y_t' : 'y_t'})
          </div>
          <div style={{ fontSize: '0.72rem', color: 'var(--ds-text-muted)' }}>{series.length} observations retained</div>
        </div>
      </div>
    </div>
  );
}
