'use client';

import React, { useState } from 'react';
import { Button, Tag, InlineNotification } from '@carbon/react';
import { View, CheckmarkOutline, Help } from '@carbon/icons-react';
import { pearsonCorrelation, correlationStrengthLabel } from '@/lib/correlationStats';

interface StudentData {
  name: string;
  hours: number;
  marks: number;
}

const RAW_DATA: StudentData[] = [
  { name: 'Rahul', hours: 1, marks: 42 },
  { name: 'Priya', hours: 2, marks: 50 },
  { name: 'Arjun', hours: 3, marks: 55 },
  { name: 'Sneha', hours: 4, marks: 65 },
  { name: 'Kabir', hours: 5, marks: 70 },
  { name: 'Meera', hours: 6, marks: 82 },
  { name: 'Riya', hours: 7, marks: 86 },
  { name: 'Aman', hours: 8, marks: 95 },
];

export function CorrelationDetective() {
  const [prediction, setPrediction] = useState<'positive' | 'negative' | 'zero' | null>(null);
  const [revealed, setRevealed] = useState(false);

  const hours = RAW_DATA.map((d) => d.hours);
  const marks = RAW_DATA.map((d) => d.marks);
  const r = pearsonCorrelation(hours, marks);
  const strengthInfo = correlationStrengthLabel(r);

  // SVG coordinate projection
  const width = 500;
  const height = 280;
  const padding = 45;
  const minX = 0;
  const maxX = 9;
  const minY = 30;
  const maxY = 100;

  const toSvgX = (x: number) => padding + ((x - minX) / (maxX - minX)) * (width - 2 * padding);
  const toSvgY = (y: number) => height - padding - ((y - minY) / (maxY - minY)) * (height - 2 * padding);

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
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Tag type="blue" size="md">Section 3.4.1</Tag>
          <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--ds-text-primary)' }}>
            Correlation Detective: Mystery of Study Hours & Marks
          </span>
        </div>
        <span style={{ fontSize: '0.75rem', fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-text-muted)' }}>
          Sample Size n = 8
        </span>
      </div>

      <p style={{ fontSize: '0.9375rem', color: 'var(--ds-text-secondary)', lineHeight: 1.5, marginBottom: '1.25rem' }}>
        Observe the 8 students below. Before calculating any formula, inspect the scatter plot and predict the direction of association.
      </p>

      {/* Main Grid: Data Table + Scatter Plot */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '1.5rem' }}>
        {/* Table */}
        <div style={{ overflowX: 'auto', background: 'var(--ds-bg-core)', padding: '1rem', borderRadius: '4px', border: '1px solid var(--ds-border-subtle)' }}>
          <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--ds-text-primary)', marginBottom: '8px' }}>
            Cohort Observation Log
          </div>
          <table style={{ width: '100%', fontSize: '0.8125rem', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--ds-border-subtle)', color: 'var(--ds-text-muted)' }}>
                <th style={{ padding: '6px' }}>Student</th>
                <th style={{ padding: '6px' }}>Study Hours (X)</th>
                <th style={{ padding: '6px' }}>Marks (Y)</th>
              </tr>
            </thead>
            <tbody>
              {RAW_DATA.map((row) => (
                <tr key={row.name} style={{ borderBottom: '1px solid var(--ds-border-subtle)' }}>
                  <td style={{ padding: '6px', fontWeight: 500, color: 'var(--ds-text-primary)' }}>{row.name}</td>
                  <td style={{ padding: '6px', fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-blue)' }}>{row.hours} h</td>
                  <td style={{ padding: '6px', fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-teal)' }}>{row.marks}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Scatter Plot */}
        <div style={{ background: 'var(--ds-bg-core)', padding: '1rem', borderRadius: '4px', border: '1px solid var(--ds-border-subtle)', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <svg viewBox={`0 0 ${width} ${height}`} style={{ width: '100%', maxWidth: '460px', height: 'auto', overflow: 'visible' }}>
            <desc>Scatter plot showing study hours versus examination marks for 8 students</desc>

            {/* Grid lines */}
            {[40, 60, 80, 100].map((tick) => (
              <g key={`y-grid-${tick}`}>
                <line
                  x1={padding}
                  y1={toSvgY(tick)}
                  x2={width - padding}
                  y2={toSvgY(tick)}
                  stroke="var(--ds-border-subtle)"
                  strokeDasharray="3 3"
                />
                <text x={padding - 8} y={toSvgY(tick) + 4} textAnchor="end" fill="var(--ds-text-muted)" fontSize="10" fontFamily="var(--ds-font-mono)">
                  {tick}
                </text>
              </g>
            ))}

            {[1, 2, 3, 4, 5, 6, 7, 8].map((tick) => (
              <g key={`x-grid-${tick}`}>
                <line
                  x1={toSvgX(tick)}
                  y1={padding}
                  x2={toSvgX(tick)}
                  y2={height - padding}
                  stroke="var(--ds-border-subtle)"
                  strokeDasharray="3 3"
                />
                <text x={toSvgX(tick)} y={height - padding + 16} textAnchor="middle" fill="var(--ds-text-muted)" fontSize="10" fontFamily="var(--ds-font-mono)">
                  {tick}h
                </text>
              </g>
            ))}

            {/* Axes */}
            <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="var(--ds-border-strong)" strokeWidth="1.5" />
            <line x1={padding} y1={padding} x2={padding} y2={height - padding} stroke="var(--ds-border-strong)" strokeWidth="1.5" />

            {/* Axis Labels */}
            <text x={width / 2} y={height - 8} textAnchor="middle" fill="var(--ds-text-secondary)" fontSize="11" fontWeight="600">
              Study Hours (X)
            </text>
            <text x={-height / 2} y={14} transform="rotate(-90)" textAnchor="middle" fill="var(--ds-text-secondary)" fontSize="11" fontWeight="600">
              Examination Marks (Y)
            </text>

            {/* Trend line if revealed */}
            {revealed && (
              <line
                x1={toSvgX(1)}
                y1={toSvgY(42.5)}
                x2={toSvgX(8)}
                y2={toSvgY(94.2)}
                stroke="var(--ds-blue)"
                strokeWidth="2"
                strokeDasharray="4 2"
              />
            )}

            {/* Points */}
            {RAW_DATA.map((d) => (
              <g key={d.name}>
                <circle
                  cx={toSvgX(d.hours)}
                  cy={toSvgY(d.marks)}
                  r="6"
                  fill={revealed ? 'var(--ds-teal)' : 'var(--ds-blue)'}
                  stroke="var(--ds-bg-core)"
                  strokeWidth="2"
                />
                <text x={toSvgX(d.hours) + 8} y={toSvgY(d.marks) - 6} fill="var(--ds-text-secondary)" fontSize="9" fontWeight="600">
                  {d.name}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </div>

      {/* Interactive Prediction Controls */}
      <div
        style={{
          background: 'var(--ds-bg-core)',
          padding: '1.25rem',
          borderRadius: '4px',
          border: '1px solid var(--ds-border-subtle)',
          marginBottom: '1rem',
        }}
      >
        <div style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--ds-text-primary)', marginBottom: '0.75rem' }}>
          Step 1: Predict the Direction of Linear Association
        </div>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '1rem' }}>
          <Button
            size="sm"
            kind={prediction === 'positive' ? 'primary' : 'tertiary'}
            onClick={() => setPrediction('positive')}
          >
            Positive Association (Points rise together)
          </Button>
          <Button
            size="sm"
            kind={prediction === 'negative' ? 'primary' : 'tertiary'}
            onClick={() => setPrediction('negative')}
          >
            Negative Association (One rises, other falls)
          </Button>
          <Button
            size="sm"
            kind={prediction === 'zero' ? 'primary' : 'tertiary'}
            onClick={() => setPrediction('zero')}
          >
            Near Zero (No clear linear trend)
          </Button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Button
            size="md"
            kind="secondary"
            renderIcon={View}
            disabled={!prediction}
            onClick={() => setRevealed(true)}
          >
            {revealed ? 'Recalculate & Re-inspect' : 'Reveal Calculated Correlation'}
          </Button>
          {!prediction && (
            <span style={{ fontSize: '0.8125rem', color: 'var(--ds-text-muted)' }}>
              Select a prediction above to unlock the mathematical calculation.
            </span>
          )}
        </div>
      </div>

      {/* Revealed Solution & Rigorous Feedback */}
      {revealed && (
        <div style={{ marginTop: '1rem' }}>
          <InlineNotification
            kind={prediction === 'positive' ? 'success' : 'info'}
            title={prediction === 'positive' ? 'Excellent deduction!' : 'Inspection analysis:'}
            subtitle={
              prediction === 'positive'
                ? 'Your prediction is correct! As study hours increase, marks consistently rise in an upward linear trajectory.'
                : 'Notice how the points ascend consistently from bottom-left to top-right. This reflects a positive association.'
            }
            style={{ marginBottom: '1rem' }}
          />

          <div
            style={{
              padding: '1.25rem',
              background: 'var(--ds-bg-core)',
              borderRadius: '4px',
              borderLeft: '4px solid var(--ds-teal)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--ds-text-primary)' }}>
                Exact Computed Pearson r = +{r?.toFixed(4)}
              </span>
              <Tag type="green" size="md">
                {strengthInfo.label}
              </Tag>
            </div>
            <p style={{ fontSize: '0.875rem', color: 'var(--ds-text-secondary)', lineHeight: 1.5, margin: 0 }}>
              <strong>Interpretation:</strong> The coefficient r = +0.984 indicates an extraordinarily strong positive linear relationship.
              However, <em>correlation does NOT establish causation</em>: we cannot assert that study hours alone caused the score increases. Confounding variables such as student prior knowledge, study quality, and attendance also play significant roles.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
