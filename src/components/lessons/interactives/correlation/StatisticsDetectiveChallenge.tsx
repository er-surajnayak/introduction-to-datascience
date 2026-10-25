'use client';

import React, { useState } from 'react';
import { Button, Tag, InlineNotification } from '@carbon/react';
import { View, CheckmarkOutline } from '@carbon/icons-react';
import { pearsonCorrelation, correlationStrengthLabel } from '@/lib/correlationStats';

interface DetectiveDataset {
  id: string;
  name: string;
  x: number[];
  y: number[];
  nature: string;
  expectedClassification: string;
}

const DETECTIVE_SETS: DetectiveDataset[] = [
  {
    id: 'set-a',
    name: 'Dataset A',
    x: [1, 2, 3, 4, 5],
    y: [2, 4, 6, 8, 10],
    nature: 'Strict linear formula Y = 2X.',
    expectedClassification: 'Perfect Positive Linear (r = +1.0)',
  },
  {
    id: 'set-b',
    name: 'Dataset B',
    x: [1, 2, 3, 4, 5],
    y: [10, 8, 6, 4, 2],
    nature: 'Strict inverse linear formula Y = 12 - 2X.',
    expectedClassification: 'Perfect Negative Linear (r = -1.0)',
  },
  {
    id: 'set-c',
    name: 'Dataset C',
    x: [-2, -1, 0, 1, 2],
    y: [4, 1, 0, 1, 4],
    nature: 'Symmetric quadratic parabola Y = X^2. Do NOT mistake for "no relationship"!',
    expectedClassification: 'Nonlinear Parabolic (r = 0.0)',
  },
  {
    id: 'set-d',
    name: 'Dataset D',
    x: [1, 2, 3, 4, 5],
    y: [3, 8, 2, 9, 5],
    nature: 'Fluctuating observations with slight upward net drift.',
    expectedClassification: 'Weak/Moderate Positive Scatter (r ~ +0.40)',
  },
];

export function StatisticsDetectiveChallenge() {
  const [activeSetIdx, setActiveSetIdx] = useState(0);
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  const dataset = DETECTIVE_SETS[activeSetIdx];
  const r = pearsonCorrelation(dataset.x, dataset.y);
  const isRevealed = !!revealed[dataset.id];

  // SVG coordinates
  const width = 420;
  const height = 240;
  const padding = 40;
  const minX = Math.min(...dataset.x) - 1;
  const maxX = Math.max(...dataset.x) + 1;
  const minY = Math.min(...dataset.y) - 1;
  const maxY = Math.max(...dataset.y) + 1;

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
          <Tag type="blue" size="md">Section 3.4.22</Tag>
          <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--ds-text-primary)' }}>
            Statistics Detective: 4-Dataset Bivariate Mystery
          </span>
        </div>
        <span style={{ fontSize: '0.75rem', fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-text-muted)' }}>
          Challenge {activeSetIdx + 1} of {DETECTIVE_SETS.length}
        </span>
      </div>

      <p style={{ fontSize: '0.9375rem', color: 'var(--ds-text-secondary)', lineHeight: 1.5, marginBottom: '1.25rem' }}>
        Inspect each dataset. Predict which is perfect positive (+1.0), perfect negative (-1.0), nonlinear with r = 0, and a noisy linear scatter. Reveal the exact calculated coefficients:
      </p>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '1.25rem', flexWrap: 'wrap' }}>
        {DETECTIVE_SETS.map((d, idx) => (
          <Button
            key={d.id}
            size="sm"
            kind={activeSetIdx === idx ? 'primary' : 'tertiary'}
            onClick={() => setActiveSetIdx(idx)}
          >
            {d.name}
          </Button>
        ))}
      </div>

      {/* Dataset & Scatter Canvas */}
      <div
        style={{
          background: 'var(--ds-bg-core)',
          padding: '1.25rem',
          borderRadius: '4px',
          border: '1px solid var(--ds-border-subtle)',
          marginBottom: '1rem',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.8125rem' }}>
          <span style={{ fontWeight: 600, color: 'var(--ds-text-primary)' }}>
            X = [{dataset.x.join(', ')}] | Y = [{dataset.y.join(', ')}]
          </span>
        </div>

        <svg viewBox={`0 0 ${width} ${height}`} style={{ width: '100%', maxWidth: '420px', height: 'auto', overflow: 'visible' }}>
          <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="var(--ds-border-strong)" strokeWidth="1.5" />
          <line x1={padding} y1={padding} x2={padding} y2={height - padding} stroke="var(--ds-border-strong)" strokeWidth="1.5" />

          {dataset.x.map((xVal, i) => (
            <g key={i}>
              <circle
                cx={toX(xVal)}
                cy={toY(dataset.y[i])}
                r="5.5"
                fill="var(--ds-blue)"
                stroke="var(--ds-bg-core)"
                strokeWidth="2"
              />
              <text x={toX(xVal) + 8} y={toY(dataset.y[i]) - 5} fill="var(--ds-text-primary)" fontSize="9" fontFamily="var(--ds-font-mono)">
                ({xVal}, {dataset.y[i]})
              </text>
            </g>
          ))}

          <text x={width / 2} y={height - 6} textAnchor="middle" fill="var(--ds-text-muted)" fontSize="10" fontWeight="600">
            Variable X
          </text>
          <text x={-height / 2} y={12} transform="rotate(-90)" textAnchor="middle" fill="var(--ds-text-muted)" fontSize="10" fontWeight="600">
            Variable Y
          </text>
        </svg>

        <div style={{ marginTop: '1rem' }}>
          <Button
            size="sm"
            kind="secondary"
            renderIcon={View}
            onClick={() => setRevealed((prev) => ({ ...prev, [dataset.id]: !prev[dataset.id] }))}
          >
            {isRevealed ? 'Hide Calculated Solution' : 'Reveal Exact Pearson r & Diagnostic'}
          </Button>
        </div>
      </div>

      {/* Revealed Solution Card */}
      {isRevealed && (
        <div style={{ background: 'var(--ds-bg-core)', padding: '1.25rem', borderRadius: '4px', borderLeft: '4px solid var(--ds-teal)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
            <span style={{ fontSize: '1.25rem', fontFamily: 'var(--ds-font-mono)', fontWeight: 700, color: 'var(--ds-text-primary)' }}>
              Calculated r = {r !== undefined ? (r > 0 ? `+${r.toFixed(4)}` : r.toFixed(4)) : 'Undefined'}
            </span>
            <Tag type="green" size="md">{dataset.expectedClassification}</Tag>
          </div>
          <p style={{ margin: 0, fontSize: '0.8125rem', color: 'var(--ds-text-secondary)', lineHeight: 1.5 }}>
            <strong>Mathematical Reality:</strong> {dataset.nature}
          </p>
        </div>
      )}
    </div>
  );
}
