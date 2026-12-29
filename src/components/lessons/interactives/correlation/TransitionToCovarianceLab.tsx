'use client';

import React from 'react';
import Link from 'next/link';
import { Tag, Button } from '@carbon/react';
import { ArrowRight, ChartScatter } from '@carbon/icons-react';

export function TransitionToCovarianceLab() {
  return (
    <div
      className="ds-glass-panel"
      style={{
        padding: '2.5rem',
        borderRadius: '4px',
        border: '1px solid var(--ds-border-strong)',
        marginBottom: '2.5rem',
        background: 'var(--ds-bg-surface)',
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Tag type="purple" size="md">Section 3.4.27</Tag>
          <span style={{ fontSize: '0.8125rem', color: 'var(--ds-text-muted)' }}>Transition to Next Topic</span>
        </div>
        <span style={{ fontSize: '0.75rem', fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-cyan)' }}>
          Standardized Correlation &rarr; Raw Joint Variation
        </span>
      </div>

      <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--ds-text-primary)', marginBottom: '0.75rem' }}>
        Pearson Correlation Gives Us a Standardized Value Between -1 and +1. But What Are We Measuring Before Standardization?
      </h3>

      <p style={{ fontSize: '0.9375rem', color: 'var(--ds-text-secondary)', lineHeight: 1.6, marginBottom: '1.5rem' }}>
        Recall the numerator of the Pearson correlation formula:
      </p>

      {/* Math Deviation Highlighting */}
      <div
        style={{
          background: 'var(--ds-bg-core)',
          padding: '1.25rem',
          borderRadius: '4px',
          border: '1px solid var(--ds-border-subtle)',
          textAlign: 'center',
          marginBottom: '1.5rem',
        }}
      >
        <div style={{ fontSize: '1.25rem', fontFamily: 'var(--ds-font-mono)', fontWeight: 700, color: 'var(--ds-teal)' }}>
          Numerator = &Sigma; (x_i - x̄) &times; (y_i - ȳ)
        </div>
        <div style={{ fontSize: '0.8125rem', color: 'var(--ds-text-muted)', marginTop: '6px' }}>
          Dividing this unstandardized sum by (n - 1) produces the fundamental metric of joint variation: <strong>Sample Covariance</strong>.
        </div>
      </div>

      {/* Bridge Box */}
      <div
        style={{
          padding: '1.5rem',
          background: 'var(--ds-bg-core)',
          borderRadius: '4px',
          borderLeft: '4px solid var(--ds-blue)',
          marginBottom: '2rem',
        }}
      >
        <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--ds-cyan)', fontWeight: 600, marginBottom: '4px' }}>
          NEXT TOPIC IN MODULE 3:
        </div>
        <div style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--ds-text-primary)', marginBottom: '8px' }}>
          3.5 — Covariance
        </div>
        <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--ds-text-secondary)', lineHeight: 1.5 }}>
          In Topic 3.5, you will explore how variables vary together in their raw physical units (e.g. meter-dollars or hour-marks), why covariance magnitude scales with measurement units, how covariance matrices power Principal Component Analysis (PCA), and how correlation is simply covariance divided by standard deviations: <code>r = Cov(X, Y) / (sX &times; sY)</code>.
        </p>
      </div>

      {/* Navigation Button */}
      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <Link href="/modules/module-3/covariance-matrices" passHref legacyBehavior>
          <Button kind="primary" renderIcon={ArrowRight} size="lg" style={{ backgroundColor: '#0f62fe' }}>
            Preview Topic 3.5: Covariance
          </Button>
        </Link>
      </div>
    </div>
  );
}
