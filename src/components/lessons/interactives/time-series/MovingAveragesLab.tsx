'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Button, Slider, Tag } from '@carbon/react';
import {
  buildPolylinePath,
  computeEMA,
  computeErrorMetrics,
  computeSMA,
  scaleLinear,
} from './timeSeriesMath';

type MaDatasetKey = 'retail' | 'stock' | 'temp';

const MA_DATASETS: Record<MaDatasetKey, { name: string; unit: string; values: number[] }> = {
  retail: {
    name: 'Retail Daily Sales (with Spike)',
    unit: '$k',
    values: [
      42, 45, 44, 48, 46, 51, 49, 53, 88, 56, 54, 58, 60, 57, 62, 61, 65, 63, 67, 66, 70, 68, 72, 71, 74, 73, 76, 78,
    ],
  },
  stock: {
    name: 'Tech Stock Close Price',
    unit: '$',
    values: [
      148, 151, 149, 154, 158, 155, 161, 159, 153, 149, 145, 147, 152, 156, 160, 164, 162, 168, 171, 169, 175, 173, 179, 176, 182, 185, 181, 187,
    ],
  },
  temp: {
    name: 'Sensor Temperature (Noisy)',
    unit: '°C',
    values: [
      22.1, 24.4, 21.8, 25.0, 23.2, 22.9, 26.1, 23.5, 24.8, 25.7, 22.6, 26.4, 25.1, 27.0, 24.2, 26.8, 25.9, 27.3, 24.9, 26.5, 27.1, 25.8, 28.0, 26.4, 27.6, 26.9, 28.2, 27.4,
    ],
  },
};

export function MovingAveragesLab() {
  const [datasetKey, setDatasetKey] = useState<MaDatasetKey>('retail');
  const [windowSize, setWindowSize] = useState<number>(5);
  const [alpha, setAlpha] = useState<number>(0.35);
  const [isSweeping, setIsSweeping] = useState<boolean>(false);

  useEffect(() => {
    if (!isSweeping) return;
    const id = setInterval(() => {
      setAlpha((prev) => {
        const next = Number((prev + 0.05).toFixed(2));
        if (next >= 0.95) {
          setIsSweeping(false);
          return 0.95;
        }
        return next;
      });
    }, 180);
    return () => clearInterval(id);
  }, [isSweeping]);

  const ds = MA_DATASETS[datasetKey];
  const values = ds.values;

  const { sma, ema, smaMetrics, emaMetrics, emaWeights } = useMemo(() => {
    const smaArr = computeSMA(values, windowSize);
    const emaArr = computeEMA(values, alpha);
    // One-step lagged predictions for fair tracking error comparison
    const smaPred = [null, ...smaArr.slice(0, -1)];
    const emaPred = [null, ...emaArr.slice(0, -1)];

    const weights: number[] = [];
    for (let lag = 0; lag < 8; lag++) {
      weights.push(alpha * (1 - alpha) ** lag);
    }

    return {
      sma: smaArr,
      ema: emaArr,
      smaMetrics: computeErrorMetrics(values, smaPred),
      emaMetrics: computeErrorMetrics(values, emaPred),
      emaWeights: weights,
    };
  }, [values, windowSize, alpha]);

  const width = 720;
  const height = 250;
  const pad = { top: 20, right: 24, bottom: 30, left: 50 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const minVal = Math.min(...values);
  const maxVal = Math.max(...values);
  const yMin = minVal - (maxVal - minVal) * 0.1;
  const yMax = maxVal + (maxVal - minVal) * 0.1;

  const xOf = (i: number) => scaleLinear(i, 0, values.length - 1, pad.left, pad.left + plotW);
  const yOf = (v: number) => scaleLinear(v, yMin, yMax, pad.top + plotH, pad.top);

  const rawPath = buildPolylinePath(values.map((v, i) => ({ x: xOf(i), y: yOf(v) })));
  const smaPath = buildPolylinePath(sma.map((v, i) => ({ x: xOf(i), y: v === null ? null : yOf(v) })));
  const emaPath = buildPolylinePath(ema.map((v, i) => ({ x: xOf(i), y: yOf(v) })));

  const equivSpan = Math.round(2 / alpha - 1);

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
          <Tag type="blue" size="md">Interactive Lab 4.3</Tag>
          <span style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--ds-text-primary)' }}>
            SMA vs. EMA Smoothing &amp; Lag Simulator
          </span>
        </div>
        <span style={{ fontSize: '0.75rem', fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-text-muted)' }}>
          SMA lag ≈ {((windowSize - 1) / 2).toFixed(1)} | EMA span ≈ {equivSpan}
        </span>
      </div>

      <p style={{ fontSize: '0.9rem', color: 'var(--ds-text-secondary)', marginBottom: '1rem', lineHeight: 1.5 }}>
        Drag the SMA window <code>k</code> and EMA smoothing factor <code>α</code> to see the smoothness-vs-responsiveness tradeoff in real time. Notice how the retail sales spike creates a delayed echo in SMA.
      </p>

      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '1rem', alignItems: 'center' }}>
        {(Object.keys(MA_DATASETS) as MaDatasetKey[]).map((key) => (
          <Button key={key} size="sm" kind={datasetKey === key ? 'primary' : 'tertiary'} onClick={() => setDatasetKey(key)}>
            {MA_DATASETS[key].name}
          </Button>
        ))}
        <Button
          size="sm"
          kind={isSweeping ? 'danger' : 'secondary'}
          onClick={() => {
            if (!isSweeping && alpha >= 0.95) setAlpha(0.05);
            setIsSweeping((s) => !s);
          }}
        >
          {isSweeping ? 'Pause α Sweep' : 'Animate α Sweep'}
        </Button>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '1.25rem',
          background: 'var(--ds-bg-core)',
          padding: '1rem 1.25rem',
          borderRadius: '4px',
          border: '1px solid var(--ds-border-subtle)',
          marginBottom: '1.25rem',
        }}
      >
        <Slider
          id="ts-ma-window"
          labelText={`SMA Window Size k = ${windowSize}`}
          min={2}
          max={12}
          step={1}
          value={windowSize}
          onChange={(e) => typeof e.value === 'number' && setWindowSize(e.value)}
        />
        <Slider
          id="ts-ma-alpha"
          labelText={`EMA Smoothing Factor α = ${alpha.toFixed(2)}`}
          min={0.05}
          max={0.95}
          step={0.05}
          value={alpha}
          onChange={(e) => typeof e.value === 'number' && setAlpha(Number(e.value.toFixed(2)))}
        />
      </div>

      {/* Main Chart */}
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

          <path d={rawPath} fill="none" stroke="var(--ds-text-muted)" strokeWidth="1.5" opacity="0.65" />
          <path d={smaPath} fill="none" stroke="var(--ds-teal)" strokeWidth="2.6" />
          <path d={emaPath} fill="none" stroke="var(--ds-amber)" strokeWidth="2.4" strokeDasharray="6 3" />
        </svg>
        <div style={{ display: 'flex', gap: '1.25rem', fontSize: '0.75rem', color: 'var(--ds-text-muted)', marginTop: '0.5rem', flexWrap: 'wrap' }}>
          <span>━━ Raw Observed ({ds.unit})</span>
          <span style={{ color: 'var(--ds-teal)' }}>━━ SMA (k = {windowSize})</span>
          <span style={{ color: 'var(--ds-amber)' }}>┅┅ EMA (α = {alpha.toFixed(2)})</span>
        </div>
      </div>

      {/* Metrics & Weight Decay */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
        <div style={{ background: 'var(--ds-bg-core)', padding: '0.9rem', borderRadius: '4px', border: '1px solid var(--ds-border-subtle)' }}>
          <div style={{ fontSize: '0.72rem', color: 'var(--ds-text-muted)', textTransform: 'uppercase', marginBottom: '4px' }}>
            One-Step Tracking RMSE
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px', fontFamily: 'var(--ds-font-mono)' }}>
            <span style={{ color: 'var(--ds-teal)' }}>SMA({windowSize}):</span>
            <strong>{smaMetrics.rmse.toFixed(2)} {ds.unit}</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--ds-font-mono)' }}>
            <span style={{ color: 'var(--ds-amber)' }}>EMA({alpha.toFixed(2)}):</span>
            <strong>{emaMetrics.rmse.toFixed(2)} {ds.unit}</strong>
          </div>
          <div style={{ fontSize: '0.72rem', color: 'var(--ds-text-muted)', marginTop: '6px' }}>
            MAE — SMA: {smaMetrics.mae.toFixed(2)} | EMA: {emaMetrics.mae.toFixed(2)}
          </div>
        </div>

        <div style={{ background: 'var(--ds-bg-core)', padding: '0.9rem', borderRadius: '4px', border: '1px solid var(--ds-border-subtle)' }}>
          <div style={{ fontSize: '0.72rem', color: 'var(--ds-text-muted)', textTransform: 'uppercase', marginBottom: '6px' }}>
            EMA Weight Decay (α(1−α)^lag)
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: '6px', height: '56px' }}>
            {emaWeights.map((w, lag) => (
              <div key={lag} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'flex-end' }}>
                <div
                  style={{
                    width: '100%',
                    height: `${Math.max(4, Math.min(100, w * 100))}%`,
                    background: 'var(--ds-amber)',
                    borderRadius: '2px 2px 0 0',
                    opacity: 0.9 - lag * 0.08,
                    transition: 'height 0.25s ease',
                  }}
                  title={`Lag ${lag}: ${(w * 100).toFixed(1)}%`}
                />
                <span style={{ fontSize: '0.625rem', fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-text-muted)', marginTop: '2px' }}>
                  t−{lag}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
