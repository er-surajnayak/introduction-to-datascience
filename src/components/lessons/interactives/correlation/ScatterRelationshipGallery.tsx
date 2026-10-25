'use client';

import React, { useState } from 'react';
import { Button, Tag, InlineNotification } from '@carbon/react';
import { View, CheckmarkOutline } from '@carbon/icons-react';
import { pearsonCorrelation, correlationStrengthLabel } from '@/lib/correlationStats';

interface GalleryItem {
  id: string;
  name: string;
  patternType: string;
  description: string;
  data: { x: number; y: number }[];
  keyObservation: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'strong-linear',
    name: '1. Tight Linear Band',
    patternType: 'Strong Positive',
    description: 'Points tightly cluster along an upward linear corridor with minimal dispersion.',
    data: [
      { x: 1, y: 12 },
      { x: 2, y: 21 },
      { x: 3, y: 31 },
      { x: 4, y: 39 },
      { x: 5, y: 52 },
      { x: 6, y: 61 },
      { x: 7, y: 69 },
    ],
    keyObservation: 'High covariance relative to variances; Pearson r is near +1.0.',
  },
  {
    id: 'diffuse-linear',
    name: '2. Diffuse Cloud',
    patternType: 'Weak Positive',
    description: 'Upward linear tendency is present but obscured by substantial perpendicular spread.',
    data: [
      { x: 1, y: 25 },
      { x: 2, y: 10 },
      { x: 3, y: 50 },
      { x: 4, y: 30 },
      { x: 5, y: 65 },
      { x: 6, y: 40 },
      { x: 7, y: 60 },
    ],
    keyObservation: 'Noticeable scatter inflates standard errors; r is moderate (~ +0.65).',
  },
  {
    id: 'clustered-groups',
    name: '3. Clustered Subgroups',
    patternType: 'Bimodal Clusters',
    description: 'Two separate clusters (low-X/low-Y and high-X/high-Y) producing deceptive aggregate correlation.',
    data: [
      { x: 1, y: 1 },
      { x: 1.5, y: 2 },
      { x: 2, y: 1.5 },
      { x: 7, y: 8 },
      { x: 7.5, y: 9 },
      { x: 8, y: 8.5 },
    ],
    keyObservation: 'Simpson’s Paradox risk: high overall r (~ +0.98) driven entirely by cluster spacing!',
  },
  {
    id: 'outlier-distorted',
    name: '4. Leverage Outlier',
    patternType: 'Inflated by Outlier',
    description: 'Normally uncorrelated points with a single distant leverage point far in the top-right.',
    data: [
      { x: 2, y: 5 },
      { x: 3, y: 4 },
      { x: 4, y: 6 },
      { x: 3, y: 5 },
      { x: 2.5, y: 4.5 },
      { x: 12, y: 18 },
    ],
    keyObservation: 'The lone point at (12, 18) acts as a high-leverage anchor, dragging r from ~0 to ~+0.95.',
  },
];

export function ScatterRelationshipGallery() {
  const [activeItemIndex, setActiveItemIndex] = useState(0);
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  const item = GALLERY_ITEMS[activeItemIndex];
  const r = pearsonCorrelation(item.data.map((d) => d.x), item.data.map((d) => d.y));
  const isRevealed = !!revealed[item.id];

  // SVG dimensions
  const width = 420;
  const height = 240;
  const padding = 35;
  const xs = item.data.map((d) => d.x);
  const ys = item.data.map((d) => d.y);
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
          <Tag type="blue" size="md">Section 3.4.9</Tag>
          <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--ds-text-primary)' }}>
            Scatter Plot Relationship Gallery: The Geometry Behind the Number
          </span>
        </div>
        <span style={{ fontSize: '0.75rem', fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-text-muted)' }}>
          Bivariate Geometry Inspection
        </span>
      </div>

      <p style={{ fontSize: '0.9375rem', color: 'var(--ds-text-secondary)', lineHeight: 1.5, marginBottom: '1.25rem' }}>
        Inspect the four distinctive scatter geometries below. See how clusters, outliers, and dispersion shape the Pearson coefficient.
      </p>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '1.25rem', flexWrap: 'wrap' }}>
        {GALLERY_ITEMS.map((g, idx) => (
          <Button
            key={g.id}
            size="sm"
            kind={activeItemIndex === idx ? 'primary' : 'tertiary'}
            onClick={() => setActiveItemIndex(idx)}
          >
            {g.name}
          </Button>
        ))}
      </div>

      {/* Card Body */}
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
        <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
          <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--ds-text-primary)' }}>{item.name}</span>
          <Tag type="cyan" size="sm">{item.patternType}</Tag>
        </div>

        <svg viewBox={`0 0 ${width} ${height}`} style={{ width: '100%', maxWidth: '420px', height: 'auto', overflow: 'visible' }}>
          <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="var(--ds-border-strong)" strokeWidth="1.5" />
          <line x1={padding} y1={padding} x2={padding} y2={height - padding} stroke="var(--ds-border-strong)" strokeWidth="1.5" />

          {item.data.map((d, i) => (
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

        <p style={{ marginTop: '1rem', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--ds-text-secondary)', textAlign: 'center' }}>
          {item.description}
        </p>

        {/* Reveal Button */}
        <div style={{ marginTop: '0.75rem' }}>
          <Button
            size="sm"
            kind="secondary"
            renderIcon={View}
            onClick={() => setRevealed((prev) => ({ ...prev, [item.id]: !prev[item.id] }))}
          >
            {isRevealed ? 'Hide Correlation Details' : 'Reveal Exact r & Analytical Insight'}
          </Button>
        </div>
      </div>

      {isRevealed && (
        <div style={{ background: 'var(--ds-bg-core)', padding: '1rem', borderRadius: '4px', borderLeft: '4px solid var(--ds-blue)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
            <span style={{ fontSize: '1.125rem', fontFamily: 'var(--ds-font-mono)', fontWeight: 700, color: 'var(--ds-text-primary)' }}>
              Pearson r = {r !== undefined ? (r > 0 ? `+${r.toFixed(4)}` : r.toFixed(4)) : 'Undefined'}
            </span>
            <Tag type="green" size="sm">{correlationStrengthLabel(r).label}</Tag>
          </div>
          <p style={{ margin: 0, fontSize: '0.8125rem', color: 'var(--ds-text-secondary)', lineHeight: 1.5 }}>
            <strong>Analytical Takeaway:</strong> {item.keyObservation}
          </p>
        </div>
      )}
    </div>
  );
}
