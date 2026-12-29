'use client';

import React, { useMemo, useState } from 'react';
import { Button, Slider, Tag } from '@carbon/react';
import { buildPolylinePath, differenceSeries, mean, scaleLinear, stdDev } from './timeSeriesMath';

type DatasetKey = 'cafe' | 'power' | 'latency';

const DATASETS: Record<
  DatasetKey,
  { name: string; unit: string; freq: string; description: string; values: number[]; startLabel: string }
> = {
  cafe: {
    name: 'Campus Cafe Daily Sales',
    unit: 'cups',
    freq: 'Daily (D)',
    description: 'Weekday spikes during exam season with softer weekends and steady semester growth.',
    startLabel: 'Day',
    values: [
      118, 132, 129, 141, 156, 94, 86,
      124, 139, 135, 148, 163, 98, 91,
      131, 144, 142, 155, 171, 102, 95,
      138, 152, 149, 161, 178, 109, 101,
    ],
  },
  power: {
    name: 'City Monthly Power Demand',
    unit: 'GWh',
    freq: 'Monthly (M)',
    description: 'Strong summer cooling peaks and mild winters over two consecutive years.',
    startLabel: 'M',
    values: [
      42, 40, 46, 55, 68, 74, 71, 65, 57, 48, 43, 41,
      45, 43, 49, 59, 73, 81, 77, 70, 61, 51, 46, 44,
    ],
  },
  latency: {
    name: 'API P95 Latency Telemetry',
    unit: 'ms',
    freq: '5-Min (5T)',
    description: 'Irregular bursty traffic with sudden upstream GC pauses and recovery.',
    startLabel: 'T',
    values: [
      112, 118, 115, 121, 134, 129, 210, 145, 126, 119, 122, 117,
      125, 131, 128, 138, 162, 245, 158, 133, 124, 120, 116, 122,
    ],
  },
};

type TransformMode = 'raw' | 'cumulative' | 'diff';

export function TimeSeriesExplorerLab() {
  const [datasetKey, setDatasetKey] = useState<DatasetKey>('cafe');
  const [mode, setMode] = useState<TransformMode>('raw');
  const [resampleBucket, setResampleBucket] = useState<number>(1);
  const [selectedIdx, setSelectedIdx] = useState<number>(4);

  const ds = DATASETS[datasetKey];

  const { series, labels } = useMemo(() => {
    const raw = ds.values;
    const grouped: number[] = [];
    const groupedLabels: string[] = [];

    for (let i = 0; i < raw.length; i += resampleBucket) {
      const slice = raw.slice(i, i + resampleBucket);
      grouped.push(mean(slice));
      const end = Math.min(i + resampleBucket, raw.length);
      groupedLabels.push(
        resampleBucket === 1 ? `${ds.startLabel} ${i + 1}` : `${ds.startLabel} ${i + 1}-${end}`
      );
    }

    if (mode === 'cumulative') {
      let running = 0;
      return {
        series: grouped.map((v) => {
          running += v;
          return running;
        }),
        labels: groupedLabels,
      };
    }

    if (mode === 'diff') {
      const diffed = differenceSeries(grouped, 1);
      return {
        series: diffed,
        labels: groupedLabels.slice(1),
      };
    }

    return { series: grouped, labels: groupedLabels };
  }, [ds, mode, resampleBucket]);

  const safeIdx = Math.min(selectedIdx, Math.max(0, series.length - 1));
  const stats = useMemo(() => {
    const m = mean(series);
    const s = stdDev(series, true);
    const minV = series.length ? Math.min(...series) : 0;
    const maxV = series.length ? Math.max(...series) : 0;
    return { mean: m, std: s, min: minV, max: maxV };
  }, [series]);

  const width = 720;
  const height = 240;
  const pad = { top: 20, right: 24, bottom: 34, left: 54 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const yMin = stats.min - (stats.max - stats.min) * 0.12 - 1;
  const yMax = stats.max + (stats.max - stats.min) * 0.12 + 1;

  const points = series.map((v, i) => ({
    x: scaleLinear(i, 0, Math.max(1, series.length - 1), pad.left, pad.left + plotW),
    y: scaleLinear(v, yMin, yMax, pad.top + plotH, pad.top),
  }));

  const meanY = scaleLinear(stats.mean, yMin, yMax, pad.top + plotH, pad.top);
  const pathD = buildPolylinePath(points);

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
          <Tag type="cyan" size="md">Interactive Lab 4.1</Tag>
          <span style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--ds-text-primary)' }}>
            Time Series Anatomy, Resampling &amp; Lag Explorer
          </span>
        </div>
        <span style={{ fontSize: '0.75rem', fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-text-muted)' }}>
          Freq: {ds.freq} | n = {series.length}
        </span>
      </div>

      <p style={{ fontSize: '0.9rem', color: 'var(--ds-text-secondary)', marginBottom: '1.25rem', lineHeight: 1.5 }}>
        Select a real-world series, aggregate consecutive observations (resampling), switch between raw values, cumulative totals, and first differences, then scrub the timestamp index slider to inspect each observation.
      </p>

      {/* Controls */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '1rem' }}>
        {(Object.keys(DATASETS) as DatasetKey[]).map((key) => (
          <Button
            key={key}
            size="sm"
            kind={datasetKey === key ? 'primary' : 'tertiary'}
            onClick={() => {
              setDatasetKey(key);
              setSelectedIdx(2);
            }}
          >
            {DATASETS[key].name}
          </Button>
        ))}
      </div>

      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
        <Button size="sm" kind={mode === 'raw' ? 'secondary' : 'ghost'} onClick={() => setMode('raw')}>
          Raw Series y_t
        </Button>
        <Button size="sm" kind={mode === 'cumulative' ? 'secondary' : 'ghost'} onClick={() => setMode('cumulative')}>
          Cumulative Sum
        </Button>
        <Button size="sm" kind={mode === 'diff' ? 'secondary' : 'ghost'} onClick={() => setMode('diff')}>
          First Difference (y_t - y_{'{t-1}'})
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
          id="ts-explorer-resample"
          labelText={`Resampling Bucket Size (${resampleBucket} period${resampleBucket > 1 ? 's' : ''})`}
          min={1}
          max={4}
          step={1}
          value={resampleBucket}
          onChange={(e) => {
            if (typeof e.value === 'number') setResampleBucket(e.value);
          }}
        />
        <Slider
          id="ts-explorer-index"
          labelText={`Inspect Observation (${labels[safeIdx] ?? '—'})`}
          min={0}
          max={Math.max(0, series.length - 1)}
          step={1}
          value={safeIdx}
          onChange={(e) => {
            if (typeof e.value === 'number') setSelectedIdx(e.value);
          }}
        />
      </div>

      {/* SVG Chart */}
      <div style={{ background: 'var(--ds-bg-core)', borderRadius: '4px', border: '1px solid var(--ds-border-subtle)', padding: '0.75rem', overflowX: 'auto', marginBottom: '1rem' }}>
        <svg viewBox={`0 0 ${width} ${height}`} style={{ width: '100%', height: 'auto', display: 'block' }}>
          {/* Grid lines */}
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

          {/* Mean line */}
          <line x1={pad.left} y1={meanY} x2={pad.left + plotW} y2={meanY} stroke="var(--ds-teal)" strokeWidth="1.2" strokeDasharray="6 4" />
          <text x={pad.left + plotW - 4} y={meanY - 5} textAnchor="end" fontSize="10" fill="var(--ds-teal)" fontFamily="var(--ds-font-mono)">
            mean = {stats.mean.toFixed(1)}
          </text>

          {/* Series line */}
          <path d={pathD} fill="none" stroke="var(--ds-cyan)" strokeWidth="2.4" strokeLinejoin="round" />

          {/* Points */}
          {points.map((pt, i) => (
            <circle
              key={i}
              cx={pt.x}
              cy={pt.y}
              r={i === safeIdx ? 6 : 3}
              fill={i === safeIdx ? 'var(--ds-amber)' : 'var(--ds-cyan)'}
              stroke="var(--ds-bg-core)"
              strokeWidth="1.5"
              style={{ cursor: 'pointer' }}
              onClick={() => setSelectedIdx(i)}
            />
          ))}

          {/* Highlight drop line */}
          {points[safeIdx] && (
            <>
              <line
                x1={points[safeIdx].x}
                y1={points[safeIdx].y}
                x2={points[safeIdx].x}
                y2={pad.top + plotH}
                stroke="var(--ds-amber)"
                strokeWidth="1"
                strokeDasharray="3 3"
              />
              <text
                x={points[safeIdx].x}
                y={pad.top + plotH + 18}
                textAnchor="middle"
                fontSize="10"
                fill="var(--ds-amber)"
                fontFamily="var(--ds-font-mono)"
              >
                {labels[safeIdx]}
              </text>
            </>
          )}
        </svg>
      </div>

      {/* Metrics Strip */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '0.75rem' }}>
        <div style={{ background: 'var(--ds-bg-core)', padding: '0.75rem', borderRadius: '4px', border: '1px solid var(--ds-border-subtle)' }}>
          <div style={{ fontSize: '0.7rem', color: 'var(--ds-text-muted)', textTransform: 'uppercase' }}>Selected Value</div>
          <div style={{ fontSize: '1.2rem', fontWeight: 700, fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-amber)' }}>
            {(series[safeIdx] ?? 0).toFixed(1)} {mode === 'diff' ? `Δ${ds.unit}` : ds.unit}
          </div>
          <div style={{ fontSize: '0.72rem', color: 'var(--ds-text-muted)' }}>{labels[safeIdx]}</div>
        </div>
        <div style={{ background: 'var(--ds-bg-core)', padding: '0.75rem', borderRadius: '4px', border: '1px solid var(--ds-border-subtle)' }}>
          <div style={{ fontSize: '0.7rem', color: 'var(--ds-text-muted)', textTransform: 'uppercase' }}>Sample Mean</div>
          <div style={{ fontSize: '1.2rem', fontWeight: 700, fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-teal)' }}>
            {stats.mean.toFixed(1)}
          </div>
        </div>
        <div style={{ background: 'var(--ds-bg-core)', padding: '0.75rem', borderRadius: '4px', border: '1px solid var(--ds-border-subtle)' }}>
          <div style={{ fontSize: '0.7rem', color: 'var(--ds-text-muted)', textTransform: 'uppercase' }}>Std Deviation</div>
          <div style={{ fontSize: '1.2rem', fontWeight: 700, fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-blue)' }}>
            {stats.std.toFixed(2)}
          </div>
        </div>
        <div style={{ background: 'var(--ds-bg-core)', padding: '0.75rem', borderRadius: '4px', border: '1px solid var(--ds-border-subtle)' }}>
          <div style={{ fontSize: '0.7rem', color: 'var(--ds-text-muted)', textTransform: 'uppercase' }}>Min / Max</div>
          <div style={{ fontSize: '1.05rem', fontWeight: 600, fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-text-primary)' }}>
            {stats.min.toFixed(1)} / {stats.max.toFixed(1)}
          </div>
        </div>
      </div>

      <p style={{ marginTop: '0.85rem', fontSize: '0.82rem', color: 'var(--ds-text-muted)' }}>
        <strong>Context:</strong> {ds.description}
      </p>
    </div>
  );
}
