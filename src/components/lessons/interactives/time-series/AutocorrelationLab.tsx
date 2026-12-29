'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Button, Slider, Tag } from '@carbon/react';
import {
  computeACF,
  computePACF,
  scaleLinear,
  seededNoise,
} from './timeSeriesMath';

type ProcessType = 'ar1' | 'ma1' | 'seasonal' | 'random-walk' | 'white-noise';

const PROCESS_META: Record<ProcessType, { label: string; hint: string }> = {
  ar1: {
    label: 'AR(1)',
    hint: 'ACF decays geometrically; PACF cuts off sharply after lag 1.',
  },
  ma1: {
    label: 'MA(1)',
    hint: 'ACF cuts off sharply after lag 1; PACF tails off alternatingly.',
  },
  seasonal: {
    label: 'Seasonal (m=8)',
    hint: 'ACF spikes periodically at lags 8, 16, 24 with alternating troughs.',
  },
  'random-walk': {
    label: 'Random Walk',
    hint: 'Non-stationary! ACF stays very close to +1.0 and decays slowly.',
  },
  'white-noise': {
    label: 'White Noise',
    hint: 'All lags k ≥ 1 lie inside the ±1.96/√n blue significance bands.',
  },
};

function CorrelogramChart({
  title,
  values,
  band,
  selectedLag,
  onSelectLag,
  barColor,
}: {
  title: string;
  values: number[];
  band: number;
  selectedLag: number;
  onSelectLag: (lag: number) => void;
  barColor: string;
}) {
  const width = 340;
  const height = 175;
  const pad = { top: 18, right: 14, bottom: 26, left: 36 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const yOf = (v: number) => scaleLinear(v, -1, 1, pad.top + plotH, pad.top);
  const zeroY = yOf(0);
  const stepX = plotW / Math.max(1, values.length);

  return (
    <div style={{ background: 'var(--ds-bg-core)', borderRadius: '4px', border: '1px solid var(--ds-border-subtle)', padding: '0.65rem 0.75rem' }}>
      <div style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--ds-text-primary)', marginBottom: '4px', fontFamily: 'var(--ds-font-mono)' }}>
        {title}
      </div>
      <svg viewBox={`0 0 ${width} ${height}`} style={{ width: '100%', height: 'auto', display: 'block' }}>
        {/* Significance band */}
        <rect
          x={pad.left}
          y={yOf(band)}
          width={plotW}
          height={Math.max(0, yOf(-band) - yOf(band))}
          fill="var(--ds-blue)"
          opacity="0.14"
        />
        <line x1={pad.left} y1={yOf(band)} x2={pad.left + plotW} y2={yOf(band)} stroke="var(--ds-blue)" strokeWidth="1" strokeDasharray="3 3" />
        <line x1={pad.left} y1={yOf(-band)} x2={pad.left + plotW} y2={yOf(-band)} stroke="var(--ds-blue)" strokeWidth="1" strokeDasharray="3 3" />
        <line x1={pad.left} y1={zeroY} x2={pad.left + plotW} y2={zeroY} stroke="var(--ds-text-muted)" strokeWidth="1" />

        {[-1, 0, 1].map((tick) => (
          <text key={tick} x={pad.left - 6} y={yOf(tick) + 3} textAnchor="end" fontSize="9" fill="var(--ds-text-muted)" fontFamily="var(--ds-font-mono)">
            {tick.toFixed(0)}
          </text>
        ))}

        {values.map((val, lag) => {
          const cx = pad.left + stepX * (lag + 0.5);
          const yVal = yOf(val);
          const isSelected = lag === selectedLag;
          return (
            <g key={lag} style={{ cursor: 'pointer' }} onClick={() => onSelectLag(lag)}>
              <line
                x1={cx}
                y1={zeroY}
                x2={cx}
                y2={yVal}
                stroke={isSelected ? 'var(--ds-amber)' : barColor}
                strokeWidth={isSelected ? 4 : 2.6}
                strokeLinecap="round"
              />
              <circle
                cx={cx}
                cy={yVal}
                r={isSelected ? 4.2 : 2.5}
                fill={isSelected ? 'var(--ds-amber)' : barColor}
              />
              {(lag === 0 || lag === selectedLag || lag % 4 === 0) && (
                <text x={cx} y={pad.top + plotH + 14} textAnchor="middle" fontSize="8.5" fill={isSelected ? 'var(--ds-amber)' : 'var(--ds-text-muted)'} fontFamily="var(--ds-font-mono)">
                  {lag}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function AutocorrelationLab() {
  const [process, setProcess] = useState<ProcessType>('ar1');
  const [coef, setCoef] = useState<number>(0.75);
  const [maxLag, setMaxLag] = useState<number>(16);
  const [selectedLag, setSelectedLag] = useState<number>(1);
  const [isPlayingLag, setIsPlayingLag] = useState<boolean>(false);

  useEffect(() => {
    if (!isPlayingLag) return;
    const id = setInterval(() => {
      setSelectedLag((prev) => {
        if (prev >= maxLag) {
          setIsPlayingLag(false);
          return prev;
        }
        return prev + 1;
      });
    }, 550);
    return () => clearInterval(id);
  }, [isPlayingLag, maxLag]);

  const { series, acf, pacf, band } = useMemo(() => {
    const n = 96;
    const eps = Array.from({ length: n }, (_, i) => seededNoise(i * 19 + 11) * 1.4);
    const y: number[] = [];

    if (process === 'ar1') {
      y.push(eps[0]);
      for (let t = 1; t < n; t++) {
        y.push(coef * y[t - 1] + eps[t]);
      }
    } else if (process === 'ma1') {
      y.push(eps[0]);
      for (let t = 1; t < n; t++) {
        y.push(eps[t] + coef * eps[t - 1]);
      }
    } else if (process === 'seasonal') {
      for (let t = 0; t < n; t++) {
        y.push(2.4 * Math.sin((2 * Math.PI * t) / 8) + 0.55 * eps[t]);
      }
    } else if (process === 'random-walk') {
      y.push(0);
      for (let t = 1; t < n; t++) {
        y.push(y[t - 1] + eps[t]);
      }
    } else {
      for (let t = 0; t < n; t++) {
        y.push(eps[t]);
      }
    }

    const acfVals = computeACF(y, maxLag);
    const pacfVals = computePACF(acfVals);
    return { series: y, acf: acfVals, pacf: pacfVals, band: 1.96 / Math.sqrt(n) };
  }, [process, coef, maxLag]);

  const safeLag = Math.min(selectedLag, acf.length - 1);

  // Lag scatter plot coordinates (y_t vs y_{t-k})
  const scatterPairs = useMemo(() => {
    const pairs: { x: number; y: number }[] = [];
    for (let t = safeLag; t < series.length; t++) {
      pairs.push({ x: series[t - safeLag], y: series[t] });
    }
    return pairs;
  }, [series, safeLag]);

  const sVals = scatterPairs.flatMap((p) => [p.x, p.y]);
  const sMin = Math.min(...sVals);
  const sMax = Math.max(...sVals);
  const scW = 240;
  const scH = 160;
  const scPad = 24;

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
          <Tag type="cyan" size="md">Interactive Lab 4.6</Tag>
          <span style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--ds-text-primary)' }}>
            Autocorrelation (ACF), Partial ACF (PACF) &amp; Lag Scatter Explorer
          </span>
        </div>
        <span style={{ fontSize: '0.75rem', fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-text-muted)' }}>
          95% band: ±{band.toFixed(2)} | lag k = {safeLag}
        </span>
      </div>

      <p style={{ fontSize: '0.9rem', color: 'var(--ds-text-secondary)', marginBottom: '1rem', lineHeight: 1.5 }}>
        Pick a stochastic process, tune the parameter <code>φ / θ</code>, and click any bar or drag the lag slider to inspect how <code>y_t</code> correlates with <code>y_{'{t−k}'}</code> in the lag scatter plot.
      </p>

      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '1rem', alignItems: 'center' }}>
        {(Object.keys(PROCESS_META) as ProcessType[]).map((key) => (
          <Button key={key} size="sm" kind={process === key ? 'primary' : 'tertiary'} onClick={() => setProcess(key)}>
            {PROCESS_META[key].label}
          </Button>
        ))}
        <Button
          size="sm"
          kind={isPlayingLag ? 'danger' : 'secondary'}
          onClick={() => {
            if (!isPlayingLag && selectedLag >= maxLag) setSelectedLag(0);
            setIsPlayingLag((p) => !p);
          }}
        >
          {isPlayingLag ? 'Pause Lag Sweep' : 'Play Lag Decay'}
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
          id="ts-acf-coef"
          labelText={`Process Parameter ${process === 'ma1' ? 'θ' : 'φ'} = ${coef.toFixed(2)}`}
          min={-0.9}
          max={0.9}
          step={0.05}
          value={coef}
          disabled={process !== 'ar1' && process !== 'ma1'}
          onChange={(e) => typeof e.value === 'number' && setCoef(Number(e.value.toFixed(2)))}
        />
        <Slider
          id="ts-acf-maxlag"
          labelText={`Max Lags Shown = ${maxLag}`}
          min={8}
          max={24}
          step={2}
          value={maxLag}
          onChange={(e) => typeof e.value === 'number' && setMaxLag(e.value)}
        />
        <Slider
          id="ts-acf-lag"
          labelText={`Inspect Lag k = ${safeLag}`}
          min={0}
          max={maxLag}
          step={1}
          value={safeLag}
          onChange={(e) => typeof e.value === 'number' && setSelectedLag(e.value)}
        />
      </div>

      {/* Dual Correlograms */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '0.85rem', marginBottom: '1rem' }}>
        <CorrelogramChart
          title="ACF (Total Autocorrelation)"
          values={acf}
          band={band}
          selectedLag={safeLag}
          onSelectLag={setSelectedLag}
          barColor="var(--ds-cyan)"
        />
        <CorrelogramChart
          title="PACF (Direct Partial Autocorrelation)"
          values={pacf}
          band={band}
          selectedLag={safeLag}
          onSelectLag={setSelectedLag}
          barColor="var(--ds-teal)"
        />
      </div>

      {/* Lag Scatter + Diagnostic Hint */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem', alignItems: 'center' }}>
        <div style={{ background: 'var(--ds-bg-core)', borderRadius: '4px', border: '1px solid var(--ds-border-subtle)', padding: '0.75rem' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--ds-amber)', marginBottom: '4px', fontFamily: 'var(--ds-font-mono)' }}>
            Lag Scatter: y_t vs y_{'{t−'}{safeLag}{'}'}
          </div>
          <svg viewBox={`0 0 ${scW} ${scH}`} style={{ width: '100%', maxWidth: '280px', height: 'auto', display: 'block', margin: '0 auto' }}>
            <line x1={scPad} y1={scH - scPad} x2={scW - scPad} y2={scH - scPad} stroke="var(--ds-border-subtle)" />
            <line x1={scPad} y1={scPad} x2={scPad} y2={scH - scPad} stroke="var(--ds-border-subtle)" />
            {scatterPairs.map((pt, i) => (
              <circle
                key={i}
                cx={scaleLinear(pt.x, sMin, sMax, scPad, scW - scPad)}
                cy={scaleLinear(pt.y, sMin, sMax, scH - scPad, scPad)}
                r={2.8}
                fill="var(--ds-amber)"
                opacity="0.72"
              />
            ))}
          </svg>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            <div style={{ background: 'var(--ds-bg-core)', padding: '0.75rem', borderRadius: '4px', border: '1px solid var(--ds-border-subtle)' }}>
              <div style={{ fontSize: '0.7rem', color: 'var(--ds-text-muted)', textTransform: 'uppercase' }}>ACF(lag {safeLag})</div>
              <div style={{ fontSize: '1.35rem', fontWeight: 700, fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-cyan)' }}>
                {acf[safeLag].toFixed(3)}
              </div>
              <div style={{ fontSize: '0.7rem', color: Math.abs(acf[safeLag]) > band ? 'var(--ds-emerald)' : 'var(--ds-text-muted)' }}>
                {Math.abs(acf[safeLag]) > band ? 'Significant (>95%)' : 'Within noise band'}
              </div>
            </div>
            <div style={{ background: 'var(--ds-bg-core)', padding: '0.75rem', borderRadius: '4px', border: '1px solid var(--ds-border-subtle)' }}>
              <div style={{ fontSize: '0.7rem', color: 'var(--ds-text-muted)', textTransform: 'uppercase' }}>PACF(lag {safeLag})</div>
              <div style={{ fontSize: '1.35rem', fontWeight: 700, fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-teal)' }}>
                {pacf[safeLag].toFixed(3)}
              </div>
              <div style={{ fontSize: '0.7rem', color: Math.abs(pacf[safeLag]) > band ? 'var(--ds-emerald)' : 'var(--ds-text-muted)' }}>
                {Math.abs(pacf[safeLag]) > band ? 'Significant (>95%)' : 'Within noise band'}
              </div>
            </div>
          </div>

          <div style={{ background: 'var(--ds-bg-core)', padding: '0.85rem', borderRadius: '4px', borderLeft: '3px solid var(--ds-cyan)', fontSize: '0.85rem', color: 'var(--ds-text-secondary)', lineHeight: 1.5 }}>
            <strong style={{ color: 'var(--ds-text-primary)' }}>Diagnostic Pattern ({PROCESS_META[process].label}):</strong>{' '}
            {PROCESS_META[process].hint}
          </div>
        </div>
      </div>
    </div>
  );
}
