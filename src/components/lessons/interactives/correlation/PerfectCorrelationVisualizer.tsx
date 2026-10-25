'use client';

import React, { useState } from 'react';
import { Button, Tag } from '@carbon/react';
import { ChartLine, Information } from '@carbon/icons-react';
import { pearsonCorrelation } from '@/lib/correlationStats';

export function PerfectCorrelationVisualizer() {
  const [mode, setMode] = useState<'positive' | 'negative'>('positive');

  const xPos = [1, 2, 3, 4, 5];
  const yPos = [2, 4, 6, 8, 10]; // Y = 2X

  const xNeg = [1, 2, 3, 4, 5];
  const yNeg = [10, 8, 6, 4, 2]; // Y = 12 - 2X

  const currentX = mode === 'positive' ? xPos : xNeg;
  const currentY = mode === 'positive' ? yPos : yNeg;
  const r = pearsonCorrelation(currentX, currentY);

  const equation = mode === 'positive' ? 'Y = 2X' : 'Y = 12 - 2X';
  const slopeDescription = mode === 'positive' ? 'Upward linear slope (+2.0)' : 'Downward linear slope (-2.0)';

  // SVG projection
  const width = 440;
  const height = 260;
  const padding = 45;
  const minX = 0;
  const maxX = 6;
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
          <Tag type="blue" size="md">Section 3.4.6</Tag>
          <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--ds-text-primary)' }}>
            Perfect Positive (r = +1.0) & Perfect Negative (r = -1.0) Visualizer
          </span>
        </div>
        <span style={{ fontSize: '0.75rem', fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-text-muted)' }}>
          Exact Mathematical Functions
        </span>
      </div>

      <p style={{ fontSize: '0.9375rem', color: 'var(--ds-text-secondary)', lineHeight: 1.5, marginBottom: '1.25rem' }}>
        Toggle between perfect positive and perfect negative correlation. Observe that every point falls exactly on a single straight line.
      </p>

      {/* Mode Switcher */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '1.25rem' }}>
        <Button
          size="sm"
          kind={mode === 'positive' ? 'primary' : 'tertiary'}
          onClick={() => setMode('positive')}
        >
          Perfect Positive: Y = 2X (r = +1.0)
        </Button>
        <Button
          size="sm"
          kind={mode === 'negative' ? 'primary' : 'tertiary'}
          onClick={() => setMode('negative')}
        >
          Perfect Negative: Y = 12 - 2X (r = -1.0)
        </Button>
      </div>

      {/* Visual Chart Canvas */}
      <div
        style={{
          background: 'var(--ds-bg-core)',
          padding: '1.25rem',
          borderRadius: '4px',
          border: '1px solid var(--ds-border-subtle)',
          marginBottom: '1.25rem',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', marginBottom: '8px', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--ds-text-primary)' }}>
            Linear Formula: <code style={{ fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-blue)' }}>{equation}</code>
          </span>
          <span style={{ fontSize: '0.8125rem', fontFamily: 'var(--ds-font-mono)', color: mode === 'positive' ? 'var(--ds-teal)' : 'var(--ds-magenta)' }}>
            Pearson r = {r !== undefined ? (r > 0 ? `+${r.toFixed(1)}` : r.toFixed(1)) : ''}
          </span>
        </div>

        <svg viewBox={`0 0 ${width} ${height}`} style={{ width: '100%', maxWidth: '440px', height: 'auto', overflow: 'visible' }}>
          {/* Grid lines */}
          {[2, 4, 6, 8, 10, 12].map((tick) => (
            <line
              key={`y-${tick}`}
              x1={padding}
              y1={toY(tick)}
              x2={width - padding}
              y2={toY(tick)}
              stroke="var(--ds-border-subtle)"
              strokeDasharray="2 2"
            />
          ))}

          {[1, 2, 3, 4, 5].map((tick) => (
            <line
              key={`x-${tick}`}
              x1={toX(tick)}
              y1={padding}
              x2={toX(tick)}
              y2={height - padding}
              stroke="var(--ds-border-subtle)"
              strokeDasharray="2 2"
            />
          ))}

          {/* Axes */}
          <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="var(--ds-border-strong)" strokeWidth="1.5" />
          <line x1={padding} y1={padding} x2={padding} y2={height - padding} stroke="var(--ds-border-strong)" strokeWidth="1.5" />

          {/* Exact Regression Straight Line */}
          <line
            x1={toX(1)}
            y1={toY(mode === 'positive' ? 2 : 10)}
            x2={toX(5)}
            y2={toY(mode === 'positive' ? 10 : 2)}
            stroke={mode === 'positive' ? 'var(--ds-teal)' : 'var(--ds-magenta)'}
            strokeWidth="2.5"
          />

          {/* Points */}
          {currentX.map((xVal, idx) => {
            const yVal = currentY[idx];
            return (
              <g key={idx}>
                <circle
                  cx={toX(xVal)}
                  cy={toY(yVal)}
                  r="6"
                  fill={mode === 'positive' ? 'var(--ds-teal)' : 'var(--ds-magenta)'}
                  stroke="var(--ds-bg-core)"
                  strokeWidth="2"
                />
                <text x={toX(xVal) + 8} y={toY(yVal) - 6} fill="var(--ds-text-primary)" fontSize="10" fontFamily="var(--ds-font-mono)">
                  ({xVal}, {yVal})
                </text>
              </g>
            );
          })}

          <text x={width / 2} y={height - 8} textAnchor="middle" fill="var(--ds-text-muted)" fontSize="11" fontWeight="600">
            Variable X
          </text>
          <text x={-height / 2} y={14} transform="rotate(-90)" textAnchor="middle" fill="var(--ds-text-muted)" fontSize="11" fontWeight="600">
            Variable Y
          </text>
        </svg>
      </div>

      {/* Critical Takeaway Note */}
      <div
        style={{
          padding: '1.25rem',
          background: 'var(--ds-bg-core)',
          borderRadius: '4px',
          borderLeft: '4px solid var(--ds-blue)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.875rem', fontWeight: 600, color: 'var(--ds-text-primary)', marginBottom: '4px' }}>
          <Information size={16} />
          <span>Crucial Statistical Distinction:</span>
        </div>
        <p style={{ fontSize: '0.8125rem', color: 'var(--ds-text-secondary)', lineHeight: 1.5, margin: 0 }}>
          <strong>A perfect correlation does NOT require variables to be identical!</strong>
          Here, X = [1, 2, 3, 4, 5] and Y = [2, 4, 6, 8, 10] have different values, different means (3 vs 6), and different spreads.
          Yet r = +1.0 because Y is an <em>exact straight-line linear transformation</em> of X without any residual scatter.
        </p>
      </div>
    </div>
  );
}
