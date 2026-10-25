'use client';

import React, { useState } from 'react';
import { Button, Tag, DataTable, Table, TableHead, TableRow, TableHeader, TableBody, TableCell } from '@carbon/react';
import { Scale, CheckmarkOutline } from '@carbon/icons-react';
import { pearsonCorrelation, spearmanCorrelation } from '@/lib/correlationStats';

interface DatasetMode {
  id: string;
  title: string;
  subtitle: string;
  data: { x: number; y: number }[];
  note: string;
  recommended: 'Pearson' | 'Spearman' | 'Both';
}

const MODES: DatasetMode[] = [
  {
    id: 'linear',
    title: '1. Approximately Linear',
    subtitle: 'Hours of practice vs. skills score',
    data: [
      { x: 1, y: 15 },
      { x: 2, y: 28 },
      { x: 3, y: 42 },
      { x: 4, y: 56 },
      { x: 5, y: 71 },
      { x: 6, y: 84 },
    ],
    note: 'Both coefficients are near +1.0. Pearson is ideal because data is continuous and linear.',
    recommended: 'Both',
  },
  {
    id: 'curved-monotonic',
    title: '2. Curved Monotonic (Exponential y = 2^x)',
    subtitle: 'Microorganism colony growth over hours',
    data: [
      { x: 1, y: 2 },
      { x: 2, y: 4 },
      { x: 3, y: 8 },
      { x: 4, y: 16 },
      { x: 5, y: 32 },
      { x: 6, y: 64 },
    ],
    note: 'Spearman rs = +1.0 because ranks ascend perfectly in lockstep. Pearson r drops to ~0.88 because the line is curved!',
    recommended: 'Spearman',
  },
  {
    id: 'ordinal-ranks',
    title: '3. Ordinal Competition Ranks',
    subtitle: 'Judge 1 Rank vs. Judge 2 Rank across contestants',
    data: [
      { x: 1, y: 2 },
      { x: 2, y: 1 },
      { x: 3, y: 3 },
      { x: 4, y: 5 },
      { x: 5, y: 4 },
    ],
    note: 'Data represents rank positions, not physical continuous measurements. Spearman is theoretically appropriate.',
    recommended: 'Spearman',
  },
];

export function PearsonVsSpearmanComparisonLab() {
  const [selectedModeIndex, setSelectedModeIndex] = useState(0);

  const mode = MODES[selectedModeIndex];
  const xs = mode.data.map((d) => d.x);
  const ys = mode.data.map((d) => d.y);

  const rPearson = pearsonCorrelation(xs, ys);
  const rSpearman = spearmanCorrelation(xs, ys);

  // SVG dimensions
  const width = 420;
  const height = 240;
  const padding = 40;
  const minX = Math.min(...xs) * 0.8;
  const maxX = Math.max(...xs) * 1.1;
  const minY = Math.min(...ys) * 0.8;
  const maxY = Math.max(...ys) * 1.1;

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
          <Tag type="teal" size="md">Section 3.4.11</Tag>
          <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--ds-text-primary)' }}>
            Pearson vs. Spearman Head-to-Head Comparison
          </span>
        </div>
        <span style={{ fontSize: '0.75rem', fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-text-muted)' }}>
          Linear Association vs. Monotonic Association
        </span>
      </div>

      <p style={{ fontSize: '0.9375rem', color: 'var(--ds-text-secondary)', lineHeight: 1.5, marginBottom: '1.25rem' }}>
        Switch between the three scenarios below to understand when Pearson under-reports relationship strength and why Spearman captures curved monotonic trends.
      </p>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '1.25rem', flexWrap: 'wrap' }}>
        {MODES.map((m, idx) => (
          <Button
            key={m.id}
            size="sm"
            kind={selectedModeIndex === idx ? 'primary' : 'tertiary'}
            onClick={() => setSelectedModeIndex(idx)}
          >
            {m.title}
          </Button>
        ))}
      </div>

      {/* Layout Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '1.25rem' }}>
        {/* Scatter Canvas */}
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
          <div style={{ width: '100%', marginBottom: '6px', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--ds-text-primary)' }}>
            {mode.subtitle}
          </div>

          <svg viewBox={`0 0 ${width} ${height}`} style={{ width: '100%', maxWidth: '420px', height: 'auto', overflow: 'visible' }}>
            <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="var(--ds-border-strong)" strokeWidth="1.5" />
            <line x1={padding} y1={padding} x2={padding} y2={height - padding} stroke="var(--ds-border-strong)" strokeWidth="1.5" />

            {mode.data.map((d, i) => (
              <circle
                key={i}
                cx={toX(d.x)}
                cy={toY(d.y)}
                r="5"
                fill="var(--ds-teal)"
                stroke="var(--ds-bg-core)"
                strokeWidth="1.5"
              />
            ))}

            <text x={width / 2} y={height - 6} textAnchor="middle" fill="var(--ds-text-muted)" fontSize="10" fontWeight="600">
              Variable X
            </text>
            <text x={-height / 2} y={12} transform="rotate(-90)" textAnchor="middle" fill="var(--ds-text-muted)" fontSize="10" fontWeight="600">
              Variable Y
            </text>
          </svg>
        </div>

        {/* Comparative Results Panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ background: 'var(--ds-bg-core)', padding: '1.25rem', borderRadius: '4px', border: '1px solid var(--ds-border-subtle)' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--ds-text-muted)', textTransform: 'uppercase', marginBottom: '8px' }}>
              Side-by-Side Coefficients
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div>
                <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--ds-blue)' }}>Pearson (r)</div>
                <div style={{ fontSize: '1.75rem', fontWeight: 700, fontFamily: 'var(--ds-font-mono)' }}>
                  {rPearson !== undefined ? (rPearson > 0 ? `+${rPearson.toFixed(3)}` : rPearson.toFixed(3)) : 'Undefined'}
                </div>
                <div style={{ fontSize: '0.6875rem', color: 'var(--ds-text-muted)' }}>Measures linear alignment</div>
              </div>

              <div>
                <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--ds-teal)' }}>Spearman (rs)</div>
                <div style={{ fontSize: '1.75rem', fontWeight: 700, fontFamily: 'var(--ds-font-mono)' }}>
                  {rSpearman !== undefined ? (rSpearman > 0 ? `+${rSpearman.toFixed(3)}` : rSpearman.toFixed(3)) : 'Undefined'}
                </div>
                <div style={{ fontSize: '0.6875rem', color: 'var(--ds-text-muted)' }}>Measures monotonic rank alignment</div>
              </div>
            </div>

            <div style={{ marginTop: '1rem', paddingTop: '0.75rem', borderTop: '1px solid var(--ds-border-subtle)' }}>
              <Tag type="blue" size="md">
                Recommended Choice: {mode.recommended}
              </Tag>
            </div>
          </div>

          <div style={{ background: 'var(--ds-bg-core)', padding: '1rem', borderRadius: '4px', borderLeft: '4px solid var(--ds-teal)' }}>
            <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--ds-text-primary)', marginBottom: '4px' }}>
              Key Analytical Insight:
            </div>
            <p style={{ margin: 0, fontSize: '0.8125rem', color: 'var(--ds-text-secondary)', lineHeight: 1.5 }}>
              {mode.note}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
