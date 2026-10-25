'use client';

import React, { useState } from 'react';
import { Button, Tag, InlineNotification } from '@carbon/react';
import { Flow, CheckmarkOutline } from '@carbon/icons-react';

interface GuideScenario {
  id: string;
  scenarioTitle: string;
  dataType: string;
  expectedPattern: string;
  recommendedMethod: string;
  rationale: string;
}

const GUIDE_SCENARIOS: GuideScenario[] = [
  {
    id: 'linear-numerical',
    scenarioTitle: 'Scenario A: Two Continuous Variables with Linear Scatter',
    dataType: 'Continuous Numerical (e.g., Temperature vs. Power Draw)',
    expectedPattern: 'Points form an approximately straight cloud without extreme leverage points.',
    recommendedMethod: 'Pearson Correlation (r)',
    rationale:
      'Pearson is the standard metric for quantifying the direction and tightness of linear associations between continuous variables.',
  },
  {
    id: 'ordinal-ranks',
    scenarioTitle: 'Scenario B: Two Ordinal Ranked Columns',
    dataType: 'Ordinal Rankings (e.g., Class Standing vs. Coding Contest Rank)',
    expectedPattern: 'Data points represent rank integers (1st, 2nd, 3rd) rather than physical continuous intervals.',
    recommendedMethod: 'Spearman Rank Correlation (rs)',
    rationale:
      'Rank values have no continuous metric distance; differences between rank 1 and 2 may not equal rank 4 and 5. Spearman directly evaluates monotonic rank concordance.',
  },
  {
    id: 'curved-monotonic',
    scenarioTitle: 'Scenario C: Curved But Consistently Monotonic Association',
    dataType: 'Exponential or Logarithmic Growth (e.g., Investment Compounding)',
    expectedPattern: 'The curve bends steeply, but every increase in X yields an increase in Y without reversals.',
    recommendedMethod: 'Spearman Rank Correlation (rs)',
    rationale:
      'Pearson underestimates curved relationships because points depart from a straight line. Spearman scores +1.0 because the rank ordering remains 100% synchronized.',
  },
  {
    id: 'u-shaped',
    scenarioTitle: 'Scenario D: Symmetrical U-Shaped Association (y = x^2)',
    dataType: 'Bivariate Parabolic (e.g., Stress Level vs. Exam Performance)',
    expectedPattern: 'Points fall initially, reach a trough, and ascend symmetrically on the other side.',
    recommendedMethod: 'Nonlinear Inspection (Neither single summary is adequate!)',
    rationale:
      'Both Pearson r and Spearman rs will evaluate to ~0.0 due to symmetry. You must use polynomial regression, mutual information, or scatter visualization rather than trusting a single correlation number.',
  },
];

export function MethodSelectionGuideLab() {
  const [activeIdx, setActiveIdx] = useState(0);

  const scenario = GUIDE_SCENARIOS[activeIdx];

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
          <Tag type="purple" size="md">Section 3.4.19</Tag>
          <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--ds-text-primary)' }}>
            Pearson vs. Spearman Decision Guide & Workflow Selector
          </span>
        </div>
        <span style={{ fontSize: '0.75rem', fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-text-muted)' }}>
          Methodology Heuristic Matrix
        </span>
      </div>

      <p style={{ fontSize: '0.9375rem', color: 'var(--ds-text-secondary)', lineHeight: 1.5, marginBottom: '1.25rem' }}>
        Select a real-world scenario below to determine whether Pearson, Spearman, or nonlinear exploratory modeling is the statistically rigorous path forward.
      </p>

      {/* Scenario Buttons */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '1.25rem', flexWrap: 'wrap' }}>
        {GUIDE_SCENARIOS.map((s, idx) => (
          <Button
            key={s.id}
            size="sm"
            kind={activeIdx === idx ? 'primary' : 'tertiary'}
            onClick={() => setActiveIdx(idx)}
          >
            {s.scenarioTitle.split(':')[0]}
          </Button>
        ))}
      </div>

      {/* Decision Card */}
      <div
        style={{
          background: 'var(--ds-bg-core)',
          padding: '1.5rem',
          borderRadius: '4px',
          border: '1px solid var(--ds-border-subtle)',
          marginBottom: '1rem',
        }}
      >
        <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--ds-text-primary)', marginBottom: '8px' }}>
          {scenario.scenarioTitle}
        </div>
        <div style={{ fontSize: '0.8125rem', color: 'var(--ds-text-muted)', marginBottom: '6px' }}>
          Data Type: <span style={{ color: 'var(--ds-text-secondary)', fontWeight: 600 }}>{scenario.dataType}</span>
        </div>
        <div style={{ fontSize: '0.8125rem', color: 'var(--ds-text-muted)', marginBottom: '1rem' }}>
          Expected Scatter Geometry: <span style={{ color: 'var(--ds-text-secondary)' }}>{scenario.expectedPattern}</span>
        </div>

        <div
          style={{
            padding: '1rem',
            background: 'var(--ds-bg-surface)',
            borderRadius: '4px',
            borderLeft: '4px solid var(--ds-blue)',
            display: 'flex',
            alignItems: 'baseline',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '8px',
          }}
        >
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--ds-text-muted)', textTransform: 'uppercase', marginBottom: '4px' }}>
              Suggested Statistical Method
            </div>
            <div style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--ds-blue)' }}>
              {scenario.recommendedMethod}
            </div>
          </div>
        </div>

        <div style={{ marginTop: '1rem', fontSize: '0.8125rem', color: 'var(--ds-text-secondary)', lineHeight: 1.5 }}>
          <strong>Theoretical Rationale:</strong> {scenario.rationale}
        </div>
      </div>
    </div>
  );
}
