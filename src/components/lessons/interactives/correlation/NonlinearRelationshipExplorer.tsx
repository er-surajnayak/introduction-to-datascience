'use client';

import React, { useState } from 'react';
import { Button, Tag, InlineNotification } from '@carbon/react';
import { Help, CheckmarkOutline } from '@carbon/icons-react';
import { pearsonCorrelation, spearmanCorrelation } from '@/lib/correlationStats';

export function NonlinearRelationshipExplorer() {
  const [userGuess, setUserGuess] = useState<'yes' | 'no' | null>(null);

  const xData = [-3, -2, -1, 0, 1, 2, 3];
  const yData = [9, 4, 1, 0, 1, 4, 9]; // Y = X^2

  const rPearson = pearsonCorrelation(xData, yData);
  const rSpearman = spearmanCorrelation(xData, yData);

  // SVG dimensions
  const width = 440;
  const height = 240;
  const padding = 45;
  const minX = -4;
  const maxX = 4;
  const minY = -1;
  const maxY = 11;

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
          <Tag type="magenta" size="md">Section 3.4.13</Tag>
          <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--ds-text-primary)' }}>
            Nonlinear Relationship Explorer: When r = 0 Hides an Exact Relationship
          </span>
        </div>
        <span style={{ fontSize: '0.75rem', fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-text-muted)' }}>
          Curvature & Symmetry Pitfall
        </span>
      </div>

      <p style={{ fontSize: '0.9375rem', color: 'var(--ds-text-secondary)', lineHeight: 1.5, marginBottom: '1.25rem' }}>
        Consider the mathematical curve <code style={{ fontFamily: 'var(--ds-font-mono)' }}>Y = X&sup2;</code> with seven points: [-3, -2, -1, 0, 1, 2, 3].
        Inspect the scatter plot and test your statistical reasoning.
      </p>

      {/* Scatter Canvas with U-curve */}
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
            Parabolic Dataset: Y = X&sup2;
          </span>
          <div style={{ display: 'flex', gap: '12px' }}>
            <span style={{ fontSize: '0.8125rem', fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-magenta)' }}>
              Pearson r = {rPearson?.toFixed(5)}
            </span>
            <span style={{ fontSize: '0.8125rem', fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-blue)' }}>
              Spearman rs = {rSpearman?.toFixed(5)}
            </span>
          </div>
        </div>

        <svg viewBox={`0 0 ${width} ${height}`} style={{ width: '100%', maxWidth: '440px', height: 'auto', overflow: 'visible' }}>
          {/* Axis lines */}
          <line x1={padding} y1={toY(0)} x2={width - padding} y2={toY(0)} stroke="var(--ds-border-strong)" strokeWidth="1.5" />
          <line x1={toX(0)} y1={padding} x2={toX(0)} y2={height - padding} stroke="var(--ds-border-strong)" strokeWidth="1.5" />

          {/* Parabola curve */}
          <path
            d={`M ${toX(-3)} ${toY(9)} Q ${toX(0)} ${toY(-3)} ${toX(3)} ${toY(9)}`}
            fill="none"
            stroke="var(--ds-border-subtle)"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />

          {/* Points */}
          {xData.map((xVal, i) => (
            <g key={i}>
              <circle
                cx={toX(xVal)}
                cy={toY(yData[i])}
                r="6"
                fill="var(--ds-magenta)"
                stroke="var(--ds-bg-core)"
                strokeWidth="2"
              />
              <text x={toX(xVal) + 8} y={toY(yData[i]) - 6} fill="var(--ds-text-primary)" fontSize="9" fontFamily="var(--ds-font-mono)">
                ({xVal}, {yData[i]})
              </text>
            </g>
          ))}

          <text x={width - padding} y={toY(0) + 16} textAnchor="end" fill="var(--ds-text-muted)" fontSize="10" fontWeight="600">
            X
          </text>
          <text x={toX(0) + 12} y={padding + 8} fill="var(--ds-text-muted)" fontSize="10" fontWeight="600">
            Y
          </text>
        </svg>
      </div>

      {/* Conceptual Question */}
      <div
        style={{
          background: 'var(--ds-bg-core)',
          padding: '1.25rem',
          borderRadius: '4px',
          border: '1px solid var(--ds-border-subtle)',
          marginBottom: '1rem',
        }}
      >
        <div style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--ds-text-primary)', marginBottom: '8px' }}>
          Diagnostic Question: Since Pearson r = 0, does zero correlation mean these two variables have no relationship?
        </div>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '0.75rem' }}>
          <Button
            size="sm"
            kind={userGuess === 'no' ? 'primary' : 'tertiary'}
            onClick={() => setUserGuess('no')}
          >
            NO — They have a clear mathematical relationship
          </Button>
          <Button
            size="sm"
            kind={userGuess === 'yes' ? 'primary' : 'tertiary'}
            onClick={() => setUserGuess('yes')}
          >
            YES — Zero correlation means variables are unrelated
          </Button>
        </div>

        {userGuess && (
          <InlineNotification
            kind={userGuess === 'no' ? 'success' : 'error'}
            title={userGuess === 'no' ? 'Correct!' : 'Fundamental Misconception Alert!'}
            subtitle={
              userGuess === 'no'
                ? 'Correct! X and Y have an exact deterministic mathematical relationship (Y = X^2). The linear correlation r = 0 because the relationship is curved (U-shaped), not straight.'
                : 'Zero correlation only means there is NO STRAIGHT LINE (linear) association! Y is an exact mathematical square of X (Y = X^2). This is why scatter plots are mandatory before interpreting r.'
            }
          />
        )}
      </div>

      <div style={{ fontSize: '0.8125rem', color: 'var(--ds-text-secondary)', background: 'var(--ds-bg-core)', padding: '0.875rem', borderRadius: '4px', borderLeft: '3px solid var(--ds-magenta)' }}>
        <strong>Symmetry Note:</strong> In this symmetric example, Spearman rank correlation rs is also 0.0 because the function decreases for negative X and increases for positive X, meaning it is not monotonic across the full domain.
      </div>
    </div>
  );
}
