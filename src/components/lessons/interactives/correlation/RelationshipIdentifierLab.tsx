'use client';

import React, { useState } from 'react';
import { Button, Tag, InlineNotification } from '@carbon/react';
import { CheckmarkOutline, MisuseOutline } from '@carbon/icons-react';
import { pearsonCorrelation } from '@/lib/correlationStats';

interface PlotScenario {
  id: string;
  title: string;
  context: string;
  data: { x: number; y: number }[];
  correctType: 'positive' | 'negative' | 'zero';
  explanation: string;
}

const SCENARIOS: PlotScenario[] = [
  {
    id: 'positive',
    title: 'Dataset A: Study Hours vs. Test Score',
    context: 'Engineering student cohort exam tracking',
    data: [
      { x: 1, y: 45 },
      { x: 2, y: 52 },
      { x: 3, y: 58 },
      { x: 4, y: 64 },
      { x: 5, y: 72 },
      { x: 6, y: 80 },
      { x: 7, y: 88 },
      { x: 8, y: 94 },
    ],
    correctType: 'positive',
    explanation:
      'As X increases, Y consistently tends to increase. Points form an upward-sloping linear band (r > 0).',
  },
  {
    id: 'negative',
    title: 'Dataset B: Product Price vs. Units Demanded',
    context: 'Retail consumer economics elasticity study',
    data: [
      { x: 10, y: 95 },
      { x: 15, y: 82 },
      { x: 20, y: 71 },
      { x: 25, y: 60 },
      { x: 30, y: 48 },
      { x: 35, y: 39 },
      { x: 40, y: 28 },
      { x: 45, y: 15 },
    ],
    correctType: 'negative',
    explanation:
      'As X increases, Y consistently tends to decrease. Points form a downward-sloping linear trend (r < 0).',
  },
  {
    id: 'zero',
    title: 'Dataset C: Shoe Size vs. Analytical IQ Score',
    context: 'Adult cognitive evaluation across shoe sizes',
    data: [
      { x: 6, y: 110 },
      { x: 7, y: 95 },
      { x: 8, y: 125 },
      { x: 9, y: 100 },
      { x: 10, y: 130 },
      { x: 11, y: 90 },
      { x: 12, y: 115 },
      { x: 13, y: 105 },
    ],
    correctType: 'zero',
    explanation:
      'Points are uniformly dispersed with no distinct upward or downward linear tilt. Pearson r is near zero. Note: near-zero correlation only rules out linear association, not nonlinear relationships.',
  },
];

export function RelationshipIdentifierLab() {
  const [selectedScenarioIndex, setSelectedScenarioIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, 'positive' | 'negative' | 'zero'>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  const scenario = SCENARIOS[selectedScenarioIndex];
  const r = pearsonCorrelation(
    scenario.data.map((d) => d.x),
    scenario.data.map((d) => d.y)
  );

  const handleSelectAnswer = (type: 'positive' | 'negative' | 'zero') => {
    setUserAnswers((prev) => ({ ...prev, [scenario.id]: type }));
    setRevealed((prev) => ({ ...prev, [scenario.id]: true }));
  };

  // SVG dimensions
  const width = 420;
  const height = 240;
  const padding = 35;
  const xs = scenario.data.map((d) => d.x);
  const ys = scenario.data.map((d) => d.y);
  const minX = Math.min(...xs) - 1;
  const maxX = Math.max(...xs) + 1;
  const minY = Math.min(...ys) - 5;
  const maxY = Math.max(...ys) + 5;

  const toX = (x: number) => padding + ((x - minX) / (maxX - minX)) * (width - 2 * padding);
  const toY = (y: number) => height - padding - ((y - minY) / (maxY - minY)) * (height - 2 * padding);

  const currentAnswer = userAnswers[scenario.id];
  const isRevealed = revealed[scenario.id];
  const isCorrect = currentAnswer === scenario.correctType;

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
          <Tag type="cyan" size="md">Section 3.4.3</Tag>
          <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--ds-text-primary)' }}>
            Relationship Identifier: Positive, Negative, or Near Zero
          </span>
        </div>
        <span style={{ fontSize: '0.75rem', fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-text-muted)' }}>
          Scenario {selectedScenarioIndex + 1} of {SCENARIOS.length}
        </span>
      </div>

      <p style={{ fontSize: '0.9375rem', color: 'var(--ds-text-secondary)', lineHeight: 1.5, marginBottom: '1.25rem' }}>
        Switch between the three scatter plots below and classify each bivariate relationship type based on visual slope and co-movement.
      </p>

      {/* Scenario Tabs */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '1.25rem', flexWrap: 'wrap' }}>
        {SCENARIOS.map((s, idx) => (
          <Button
            key={s.id}
            size="sm"
            kind={selectedScenarioIndex === idx ? 'primary' : 'tertiary'}
            onClick={() => setSelectedScenarioIndex(idx)}
          >
            {s.title.split(':')[0]}
          </Button>
        ))}
      </div>

      {/* Visual Chart Card */}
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
          <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--ds-text-primary)' }}>{scenario.title}</span>
          <span style={{ fontSize: '0.75rem', color: 'var(--ds-text-muted)' }}>{scenario.context}</span>
        </div>

        <svg viewBox={`0 0 ${width} ${height}`} style={{ width: '100%', maxWidth: '420px', height: 'auto', overflow: 'visible' }}>
          {/* Axis lines */}
          <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="var(--ds-border-strong)" strokeWidth="1.5" />
          <line x1={padding} y1={padding} x2={padding} y2={height - padding} stroke="var(--ds-border-strong)" strokeWidth="1.5" />

          {/* Points */}
          {scenario.data.map((d, i) => (
            <circle
              key={i}
              cx={toX(d.x)}
              cy={toY(d.y)}
              r="5"
              fill="var(--ds-blue)"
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

      {/* Selection Options */}
      <div style={{ marginBottom: '1.25rem' }}>
        <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--ds-text-primary)', marginBottom: '8px' }}>
          Classify this relationship:
        </div>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <Button
            size="sm"
            kind={currentAnswer === 'positive' ? 'primary' : 'tertiary'}
            onClick={() => handleSelectAnswer('positive')}
          >
            Positive Correlation (r &gt; 0)
          </Button>
          <Button
            size="sm"
            kind={currentAnswer === 'negative' ? 'primary' : 'tertiary'}
            onClick={() => handleSelectAnswer('negative')}
          >
            Negative Correlation (r &lt; 0)
          </Button>
          <Button
            size="sm"
            kind={currentAnswer === 'zero' ? 'primary' : 'tertiary'}
            onClick={() => handleSelectAnswer('zero')}
          >
            Near-Zero Linear Correlation (r &asymp; 0)
          </Button>
        </div>
      </div>

      {/* Feedback Notification */}
      {isRevealed && (
        <div>
          <InlineNotification
            kind={isCorrect ? 'success' : 'error'}
            title={isCorrect ? 'Correct Classification!' : 'Not Quite:'}
            subtitle={
              isCorrect
                ? `You correctly identified this as ${scenario.correctType.toUpperCase()} correlation. Calculated r = ${r !== undefined ? (r >= 0 ? `+${r.toFixed(3)}` : r.toFixed(3)) : 'undefined'}.`
                : `This scatter plot exhibits ${scenario.correctType.toUpperCase()} association. Calculated r = ${r !== undefined ? (r >= 0 ? `+${r.toFixed(3)}` : r.toFixed(3)) : 'undefined'}.`
            }
            style={{ marginBottom: '0.75rem' }}
          />
          <div style={{ fontSize: '0.8125rem', color: 'var(--ds-text-secondary)', background: 'var(--ds-bg-core)', padding: '0.875rem', borderRadius: '4px', borderLeft: '3px solid var(--ds-blue)' }}>
            <strong>Statistical Insight:</strong> {scenario.explanation}
          </div>
        </div>
      )}
    </div>
  );
}
