'use client';

import React from 'react';
import { Tag } from '@carbon/react';
import { DecisionTree, ChartScatter, Caution } from '@carbon/icons-react';

export function CorrelationTopicSummary() {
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
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Tag type="teal" size="md">Section 3.4.26</Tag>
          <span style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--ds-text-primary)' }}>
            Topic 3.4 Summary: The Architectural Tree of Correlation
          </span>
        </div>
        <span style={{ fontSize: '0.75rem', fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-text-muted)' }}>
          Comprehensive Conceptual Architecture
        </span>
      </div>

      {/* Visual Hierarchy Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '1rem',
          marginBottom: '2rem',
        }}
      >
        {/* Direction Branch */}
        <div style={{ background: 'var(--ds-bg-core)', padding: '1.25rem', borderRadius: '4px', border: '1px solid var(--ds-border-subtle)' }}>
          <div style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--ds-blue)', marginBottom: '8px' }}>
            1. DIRECTION (Sign)
          </div>
          <ul style={{ margin: 0, paddingLeft: '1.25rem', fontSize: '0.8125rem', color: 'var(--ds-text-secondary)', lineHeight: 1.6 }}>
            <li><strong>Positive (r &gt; 0):</strong> Y ascends as X ascends.</li>
            <li><strong>Negative (r &lt; 0):</strong> Y descends as X ascends.</li>
            <li><strong>Near Zero (r &asymp; 0):</strong> No linear inclination.</li>
          </ul>
        </div>

        {/* Strength Branch */}
        <div style={{ background: 'var(--ds-bg-core)', padding: '1.25rem', borderRadius: '4px', border: '1px solid var(--ds-border-subtle)' }}>
          <div style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--ds-teal)', marginBottom: '8px' }}>
            2. STRENGTH (|r|)
          </div>
          <ul style={{ margin: 0, paddingLeft: '1.25rem', fontSize: '0.8125rem', color: 'var(--ds-text-secondary)', lineHeight: 1.6 }}>
            <li><strong>Perfect (|r| = 1.0):</strong> Points on exact line.</li>
            <li><strong>Strong (|r| &ge; 0.70):</strong> Tightly clustered band.</li>
            <li><strong>Moderate (|r| &ge; 0.40):</strong> Noticeable scatter.</li>
            <li><strong>Weak (|r| &ge; 0.10):</strong> Diffuse tendency.</li>
          </ul>
        </div>

        {/* Methods Branch */}
        <div style={{ background: 'var(--ds-bg-core)', padding: '1.25rem', borderRadius: '4px', border: '1px solid var(--ds-border-subtle)' }}>
          <div style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--ds-purple)', marginBottom: '8px' }}>
            3. METHODS
          </div>
          <ul style={{ margin: 0, paddingLeft: '1.25rem', fontSize: '0.8125rem', color: 'var(--ds-text-secondary)', lineHeight: 1.6 }}>
            <li><strong>Pearson (r):</strong> Linear continuous.</li>
            <li><strong>Spearman (rs):</strong> Monotonic ranks.</li>
            <li><strong>Ties Handling:</strong> Fractional mid-ranks.</li>
          </ul>
        </div>

        {/* Limitations Branch */}
        <div style={{ background: 'var(--ds-bg-core)', padding: '1.25rem', borderRadius: '4px', border: '1px solid var(--ds-border-subtle)' }}>
          <div style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--ds-magenta)', marginBottom: '8px' }}>
            4. LIMITATIONS
          </div>
          <ul style={{ margin: 0, paddingLeft: '1.25rem', fontSize: '0.8125rem', color: 'var(--ds-text-secondary)', lineHeight: 1.6 }}>
            <li><strong>Nonlinear Blindspot:</strong> y = x&sup2; gives r = 0!</li>
            <li><strong>Outlier Leverage:</strong> Single point inflates r.</li>
            <li><strong>Confounding:</strong> 3rd factor drives both.</li>
            <li><strong>NO Causation:</strong> r &ne; proof of cause.</li>
          </ul>
        </div>
      </div>

      {/* Final Axiom Card */}
      <div
        style={{
          padding: '1.5rem',
          background: 'var(--ds-bg-core)',
          borderRadius: '4px',
          borderLeft: '4px solid var(--ds-teal)',
          textAlign: 'center',
        }}
      >
        <div style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--ds-text-primary)', fontStyle: 'italic', marginBottom: '8px' }}>
          &quot;Correlation tells us how strongly two variables move together in a particular statistical sense.
          It does not tell us why they move together.&quot;
        </div>
        <p style={{ margin: 0, fontSize: '0.8125rem', color: 'var(--ds-text-secondary)' }}>
          Always combine numerical correlation coefficients with bivariate scatter plots, domain understanding, and controlled causal experiments.
        </p>
      </div>
    </div>
  );
}
