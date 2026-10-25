'use client';

import React, { useState } from 'react';
import { Button, Tag, InlineNotification } from '@carbon/react';
import { Restaurant, View, Analytics } from '@carbon/icons-react';
import { pearsonCorrelation, spearmanCorrelation, correlationStrengthLabel } from '@/lib/correlationStats';

interface DishItem {
  id: number;
  price: number;
  rating: number;
}

const DISH_DATA: DishItem[] = [
  { id: 1, price: 100, rating: 4.1 },
  { id: 2, price: 130, rating: 4.3 },
  { id: 3, price: 160, rating: 3.8 },
  { id: 4, price: 190, rating: 4.5 },
  { id: 5, price: 220, rating: 4.0 },
  { id: 6, price: 250, rating: 4.4 },
  { id: 7, price: 280, rating: 3.9 },
  { id: 8, price: 310, rating: 4.2 },
];

export function RestaurantAnalyticsCaseStudy() {
  const [revealed, setRevealed] = useState(false);
  const [userHypothesis, setUserHypothesis] = useState<'positive' | 'negative' | 'zero' | null>(null);

  const prices = DISH_DATA.map((d) => d.price);
  const ratings = DISH_DATA.map((d) => d.rating);

  const rPearson = pearsonCorrelation(prices, ratings);
  const rSpearman = spearmanCorrelation(prices, ratings);
  const info = correlationStrengthLabel(rPearson);

  // SVG projections
  const width = 420;
  const height = 240;
  const padding = 45;
  const minX = 80;
  const maxX = 330;
  const minY = 3.5;
  const maxY = 4.8;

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
          <Tag type="teal" size="md">Section 3.4.21</Tag>
          <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--ds-text-primary)' }}>
            Real-World Case Study: Restaurant Menu Pricing vs. Customer Ratings
          </span>
        </div>
        <span style={{ fontSize: '0.75rem', fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-text-muted)' }}>
          Hospitality Analytics
        </span>
      </div>

      <p style={{ fontSize: '0.9375rem', color: 'var(--ds-text-secondary)', lineHeight: 1.5, marginBottom: '1.25rem' }}>
        A restaurant manager hypothesizes: <em>&quot;If we charge higher prices, customers perceive our food as premium and award higher ratings.&quot;</em>
        Analyze the 8 menu items below to test this business assumption mathematically.
      </p>

      {/* Grid: Table + Scatter Plot */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '1.25rem' }}>
        {/* Table */}
        <div style={{ background: 'var(--ds-bg-core)', padding: '1rem', borderRadius: '4px', border: '1px solid var(--ds-border-subtle)', overflowX: 'auto' }}>
          <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--ds-text-primary)', marginBottom: '8px' }}>
            Menu Items Sample Data
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8125rem', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--ds-border-subtle)', color: 'var(--ds-text-muted)' }}>
                <th style={{ padding: '6px' }}>Item #</th>
                <th style={{ padding: '6px' }}>Dish Price (X)</th>
                <th style={{ padding: '6px' }}>Rating / 5.0 (Y)</th>
              </tr>
            </thead>
            <tbody>
              {DISH_DATA.map((d) => (
                <tr key={d.id} style={{ borderBottom: '1px solid var(--ds-border-subtle)' }}>
                  <td style={{ padding: '6px' }}>Dish #{d.id}</td>
                  <td style={{ padding: '6px', fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-blue)' }}>${d.price}</td>
                  <td style={{ padding: '6px', fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-teal)' }}>{d.rating} ★</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Scatter Plot */}
        <div style={{ background: 'var(--ds-bg-core)', padding: '1rem', borderRadius: '4px', border: '1px solid var(--ds-border-subtle)', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <svg viewBox={`0 0 ${width} ${height}`} style={{ width: '100%', maxWidth: '420px', height: 'auto', overflow: 'visible' }}>
            <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="var(--ds-border-strong)" strokeWidth="1.5" />
            <line x1={padding} y1={padding} x2={padding} y2={height - padding} stroke="var(--ds-border-strong)" strokeWidth="1.5" />

            {DISH_DATA.map((d) => (
              <circle
                key={d.id}
                cx={toX(d.price)}
                cy={toY(d.rating)}
                r="5.5"
                fill="var(--ds-teal)"
                stroke="var(--ds-bg-core)"
                strokeWidth="2"
              />
            ))}

            <text x={width / 2} y={height - 8} textAnchor="middle" fill="var(--ds-text-muted)" fontSize="10" fontWeight="600">
              Dish Price ($)
            </text>
            <text x={-height / 2} y={12} transform="rotate(-90)" textAnchor="middle" fill="var(--ds-text-muted)" fontSize="10" fontWeight="600">
              Customer Rating (★)
            </text>
          </svg>
        </div>
      </div>

      {/* Hypothesis Check */}
      <div style={{ background: 'var(--ds-bg-core)', padding: '1.25rem', borderRadius: '4px', border: '1px solid var(--ds-border-subtle)', marginBottom: '1rem' }}>
        <div style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--ds-text-primary)', marginBottom: '8px' }}>
          What does the empirical scatter plot suggest about the owner&apos;s hypothesis?
        </div>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '0.75rem' }}>
          <Button
            size="sm"
            kind={userHypothesis === 'positive' ? 'primary' : 'tertiary'}
            onClick={() => setUserHypothesis('positive')}
          >
            Hypothesis Supported: Higher prices lead to higher ratings
          </Button>
          <Button
            size="sm"
            kind={userHypothesis === 'zero' ? 'primary' : 'tertiary'}
            onClick={() => setUserHypothesis('zero')}
          >
            Hypothesis Refuted: No clear linear relationship exists
          </Button>
        </div>

        <Button
          size="sm"
          kind="secondary"
          renderIcon={View}
          onClick={() => setRevealed(true)}
        >
          {revealed ? 'Recalculate Coefficients' : 'Compute Exact Correlation Coefficients'}
        </Button>
      </div>

      {/* Computed Real Results */}
      {revealed && (
        <div style={{ marginTop: '1rem' }}>
          <div style={{ background: 'var(--ds-bg-core)', padding: '1.25rem', borderRadius: '4px', borderLeft: '4px solid var(--ds-teal)', marginBottom: '1rem' }}>
            <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', marginBottom: '8px' }}>
              <div>
                <span style={{ fontSize: '0.75rem', color: 'var(--ds-text-muted)' }}>Exact Pearson r:</span>
                <div style={{ fontSize: '1.5rem', fontFamily: 'var(--ds-font-mono)', fontWeight: 700, color: 'var(--ds-text-primary)' }}>
                  +{rPearson?.toFixed(4)}
                </div>
              </div>
              <div>
                <span style={{ fontSize: '0.75rem', color: 'var(--ds-text-muted)' }}>Exact Spearman rs:</span>
                <div style={{ fontSize: '1.5rem', fontFamily: 'var(--ds-font-mono)', fontWeight: 700, color: 'var(--ds-text-primary)' }}>
                  +{rSpearman?.toFixed(4)}
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <Tag type="gray" size="md">
                  {info.label}
                </Tag>
              </div>
            </div>

            <p style={{ margin: 0, fontSize: '0.8125rem', color: 'var(--ds-text-secondary)', lineHeight: 1.5 }}>
              <strong>Business Reality:</strong> The actual calculated Pearson correlation is approximately r = +0.05 (near zero).
              There is virtually no linear association between menu price and customer rating. Increasing dish prices will not magically elevate customer satisfaction; ratings depend heavily on unmeasured variables such as culinary taste, service speed, freshness, and portion sizing.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
