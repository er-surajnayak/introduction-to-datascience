'use client';

import React, { useState } from 'react';
import { Button, Tag, Slider, Checkbox, InlineNotification } from '@carbon/react';
import { Warning, TrashCan, Add, Reset } from '@carbon/icons-react';
import { pearsonCorrelation, correlationStrengthLabel } from '@/lib/correlationStats';

interface DataPoint {
  id: string;
  x: number;
  y: number;
}

const BASE_POINTS: DataPoint[] = [
  { id: 'b1', x: 2, y: 3 },
  { id: 'b2', x: 3, y: 4 },
  { id: 'b3', x: 4, y: 5 },
  { id: 'b4', x: 5, y: 6 },
  { id: 'b5', x: 6, y: 7 },
  { id: 'b6', x: 7, y: 8 },
  { id: 'b7', x: 8, y: 9 },
];

export function OutlierImpactSimulator() {
  const [includeOutlier, setIncludeOutlier] = useState<boolean>(true);
  const [outlierX, setOutlierX] = useState<number>(14);
  const [outlierY, setOutlierY] = useState<number>(2);

  const baseXs = BASE_POINTS.map((p) => p.x);
  const baseYs = BASE_POINTS.map((p) => p.y);
  const rBase = pearsonCorrelation(baseXs, baseYs) ?? 1.0;

  const currentPoints = includeOutlier
    ? [...BASE_POINTS, { id: 'outlier', x: outlierX, y: outlierY }]
    : BASE_POINTS;

  const currentXs = currentPoints.map((p) => p.x);
  const currentYs = currentPoints.map((p) => p.y);
  const rCurrent = pearsonCorrelation(currentXs, currentYs) ?? 0;
  const deltaR = rCurrent - rBase;

  // SVG dimensions
  const width = 440;
  const height = 240;
  const padding = 35;
  const minX = 0;
  const maxX = 16;
  const minY = 0;
  const maxY = 12;

  const toX = (x: number) => padding + ((x - minX) / (maxX - minX)) * (width - 2 * padding);
  const toY = (y: number) => height - padding - ((y - minY) / (maxY - minY)) * (height - 2 * padding);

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
          <Tag type="red" size="md">Section 3.4.14</Tag>
          <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--ds-text-primary)' }}>
            Outlier Impact Simulator: The Fragility of Pearson r
          </span>
        </div>
        <span style={{ fontSize: '0.75rem', fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-text-muted)' }}>
          Leverage Points Analysis
        </span>
      </div>

      <p style={{ fontSize: '0.9375rem', color: 'var(--ds-text-secondary)', lineHeight: 1.5, marginBottom: '1.25rem' }}>
        Observe how a single distant observation can distort a near-perfect linear relationship. Adjust the outlier&apos;s coordinates or toggle its presence to measure sensitivity.
      </p>

      {/* Grid: Plot + Controls */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '1.25rem' }}>
        {/* SVG Scatter */}
        <div
          style={{
            background: 'var(--ds-bg-core)',
            padding: '1rem',
            borderRadius: '4px',
            border: '1px solid var(--ds-border-subtle)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <svg viewBox={`0 0 ${width} ${height}`} style={{ width: '100%', maxWidth: '440px', height: 'auto', overflow: 'visible' }}>
            <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="var(--ds-border-strong)" strokeWidth="1.5" />
            <line x1={padding} y1={padding} x2={padding} y2={height - padding} stroke="var(--ds-border-strong)" strokeWidth="1.5" />

            {/* Base Points */}
            {BASE_POINTS.map((p) => (
              <circle
                key={p.id}
                cx={toX(p.x)}
                cy={toY(p.y)}
                r="5"
                fill="var(--ds-blue)"
                stroke="var(--ds-bg-core)"
                strokeWidth="1.5"
              />
            ))}

            {/* Outlier Point if present */}
            {includeOutlier && (
              <g>
                <circle
                  cx={toX(outlierX)}
                  cy={toY(outlierY)}
                  r="7"
                  fill="var(--ds-magenta)"
                  stroke="var(--ds-bg-core)"
                  strokeWidth="2"
                />
                <text x={toX(outlierX) + 8} y={toY(outlierY) + 4} fill="var(--ds-magenta)" fontSize="10" fontWeight="700">
                  Outlier ({outlierX}, {outlierY})
                </text>
              </g>
            )}

            <text x={width / 2} y={height - 6} textAnchor="middle" fill="var(--ds-text-muted)" fontSize="10" fontWeight="600">
              Variable X
            </text>
            <text x={-height / 2} y={12} transform="rotate(-90)" textAnchor="middle" fill="var(--ds-text-muted)" fontSize="10" fontWeight="600">
              Variable Y
            </text>
          </svg>
        </div>

        {/* Controls & Metrics Panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {/* Metrics Card */}
          <div style={{ background: 'var(--ds-bg-core)', padding: '1.25rem', borderRadius: '4px', border: '1px solid var(--ds-border-subtle)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '8px' }}>
              <div>
                <div style={{ fontSize: '0.75rem', color: 'var(--ds-text-muted)' }}>Base Dataset (n=7)</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 700, fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-teal)' }}>
                  +{rBase.toFixed(4)}
                </div>
              </div>
              <div>
                <div style={{ fontSize: '0.75rem', color: 'var(--ds-text-muted)' }}>
                  {includeOutlier ? 'With Outlier (n=8)' : 'Outlier Excluded'}
                </div>
                <div style={{ fontSize: '1.5rem', fontWeight: 700, fontFamily: 'var(--ds-font-mono)', color: rCurrent > 0.5 ? 'var(--ds-teal)' : 'var(--ds-magenta)' }}>
                  {rCurrent > 0 ? `+${rCurrent.toFixed(4)}` : rCurrent.toFixed(4)}
                </div>
              </div>
            </div>

            <div style={{ borderTop: '1px solid var(--ds-border-subtle)', paddingTop: '6px', fontSize: '0.8125rem' }}>
              <span>Impact (&Delta;r): </span>
              <strong style={{ color: Math.abs(deltaR) > 0.3 ? 'var(--ds-magenta)' : 'var(--ds-text-primary)', fontFamily: 'var(--ds-font-mono)' }}>
                {(deltaR > 0 ? `+` : '') + deltaR.toFixed(4)}
              </strong>
            </div>
          </div>

          {/* Outlier Adjuster */}
          <div style={{ background: 'var(--ds-bg-core)', padding: '1rem', borderRadius: '4px', border: '1px solid var(--ds-border-subtle)' }}>
            <div style={{ marginBottom: '8px' }}>
              <Checkbox
                id="toggle-outlier"
                labelText="Inject Influential Outlier"
                checked={includeOutlier}
                onChange={(_, { checked }) => setIncludeOutlier(checked)}
              />
            </div>

            {includeOutlier && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <Slider
                  id="outlier-x-slider"
                  labelText={`Outlier X Coordinate: ${outlierX}`}
                  min={1}
                  max={15}
                  step={1}
                  value={outlierX}
                  onChange={(e) => {
                    if (typeof e.value === 'number') setOutlierX(e.value);
                  }}
                />
                <Slider
                  id="outlier-y-slider"
                  labelText={`Outlier Y Coordinate: ${outlierY}`}
                  min={1}
                  max={11}
                  step={1}
                  value={outlierY}
                  onChange={(e) => {
                    if (typeof e.value === 'number') setOutlierY(e.value);
                  }}
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Methodological Guidance Alert */}
      <div
        style={{
          padding: '1.25rem',
          background: 'var(--ds-bg-core)',
          borderRadius: '4px',
          borderLeft: '4px solid var(--ds-red)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.875rem', fontWeight: 600, color: 'var(--ds-text-primary)', marginBottom: '4px' }}>
          <Warning size={16} />
          <span>Professional Data Science Practice:</span>
        </div>
        <p style={{ fontSize: '0.8125rem', color: 'var(--ds-text-secondary)', lineHeight: 1.5, margin: 0 }}>
          Never automatically delete an outlier just because it weakens your correlation!
          Outliers may represent legitimate extreme occurrences or critical edge cases.
          Always investigate: Is it a data entry error? An instrumentation glitch? Or a genuine rare phenomenon?
          Best practice is to compute and report correlation coefficients <strong>both with and without</strong> the influential observation.
        </p>
      </div>
    </div>
  );
}
