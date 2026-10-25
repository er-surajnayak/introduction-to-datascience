'use client';

import React, { useState } from 'react';
import { Button, Tag, InlineNotification } from '@carbon/react';
import { correlationMatrix } from '@/lib/correlationStats';

const HOUSE_DATA = [
  { name: 'Area', values: [1200, 1500, 1800, 2100, 2400, 2800, 3200, 3600] },
  { name: 'Bedrooms', values: [2, 3, 3, 4, 4, 4, 5, 5] },
  { name: 'Bathrooms', values: [1, 2, 2, 2.5, 3, 3, 3.5, 4] },
  { name: 'BuildingAge', values: [25, 20, 18, 12, 8, 5, 2, 1] },
  { name: 'DistToCity', values: [18, 15, 14, 10, 8, 6, 4, 2] },
  { name: 'SellingPrice', values: [220, 280, 330, 410, 480, 560, 650, 740] },
];

export function CorrelationFeatureAnalysisLab() {
  const [selectedFeature, setSelectedFeature] = useState<string>('Area');

  const { names, matrix } = correlationMatrix(HOUSE_DATA, 'pearson');
  const targetIdx = names.indexOf('SellingPrice');
  const featureIdx = names.indexOf(selectedFeature);
  const targetR = matrix[featureIdx][targetIdx] ?? 0;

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
          <Tag type="blue" size="md">Section 3.4.20</Tag>
          <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--ds-text-primary)' }}>
            Correlation in Feature Analysis & Multicollinearity
          </span>
        </div>
        <Tag type="teal" size="sm">
          Target: SellingPrice
        </Tag>
      </div>

      <p style={{ fontSize: '0.9375rem', color: 'var(--ds-text-secondary)', lineHeight: 1.5, marginBottom: '1.25rem' }}>
        In machine learning and regression modeling, correlation helps screen candidate features against the target variable and detect redundant collinear predictors. Select a predictor below:
      </p>

      {/* Feature Selector Tabs */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '1.25rem', flexWrap: 'wrap' }}>
        {names
          .filter((n) => n !== 'SellingPrice')
          .map((name) => (
            <Button
              key={name}
              size="sm"
              kind={selectedFeature === name ? 'primary' : 'tertiary'}
              onClick={() => setSelectedFeature(name)}
            >
              {name}
            </Button>
          ))}
      </div>

      {/* Feature Readout Box */}
      <div
        style={{
          background: 'var(--ds-bg-core)',
          padding: '1.25rem',
          borderRadius: '4px',
          borderLeft: '4px solid var(--ds-blue)',
          marginBottom: '1rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
        }}
      >
        <div>
          <div style={{ fontSize: '0.75rem', color: 'var(--ds-text-muted)', textTransform: 'uppercase', marginBottom: '4px' }}>
            Linear Correlation with Target (SellingPrice)
          </div>
          <div style={{ fontSize: '1.75rem', fontFamily: 'var(--ds-font-mono)', fontWeight: 700, color: targetR > 0 ? 'var(--ds-teal)' : 'var(--ds-magenta)' }}>
            r = {targetR > 0 ? `+${targetR.toFixed(3)}` : targetR.toFixed(3)}
          </div>
        </div>

        <div>
          <Tag type={Math.abs(targetR) > 0.8 ? 'green' : Math.abs(targetR) > 0.5 ? 'blue' : 'gray'} size="md">
            {Math.abs(targetR) > 0.8 ? 'Strong Candidate Predictor' : 'Moderate Association'}
          </Tag>
        </div>
      </div>

      {/* Core Machine Learning Rule */}
      <div style={{ fontSize: '0.8125rem', color: 'var(--ds-text-secondary)', background: 'var(--ds-bg-core)', padding: '1rem', borderRadius: '4px', border: '1px solid var(--ds-border-subtle)' }}>
        <strong>Important Machine Learning Principle:</strong>
        <ul style={{ margin: '6px 0 0 1rem', padding: 0, lineHeight: 1.5 }}>
          <li>
            <strong>High Feature-Target Correlation:</strong> Suggests strong linear predictive utility for regression models.
          </li>
          <li>
            <strong>High Feature-Feature Correlation (e.g. Area & Bedrooms r &gt; 0.90):</strong> Indicates multicollinearity and redundant information. Both may inflate standard errors if retained simultaneously.
          </li>
          <li>
            <strong>Do NOT Discard Low Target Correlation Blindly:</strong> A predictor with near-zero linear r might have a parabolic relationship or act as a powerful modifier in multi-variable tree ensembles.
          </li>
        </ul>
      </div>
    </div>
  );
}
