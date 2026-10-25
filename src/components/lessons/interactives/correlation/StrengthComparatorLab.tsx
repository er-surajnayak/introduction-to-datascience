'use client';

import React, { useState } from 'react';
import { Slider, Tag, Button, InlineNotification } from '@carbon/react';
import { Compare, ArrowRight } from '@carbon/icons-react';

export function StrengthComparatorLab() {
  const [r1, setR1] = useState<number>(-0.92);
  const [r2, setR2] = useState<number>(0.45);
  const [answeredQuestion, setAnsweredQuestion] = useState<string | null>(null);

  const mag1 = Math.abs(r1);
  const mag2 = Math.abs(r2);

  let stronger = 'Equal';
  if (mag1 > mag2) stronger = 'r1';
  else if (mag2 > mag1) stronger = 'r2';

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
          <Tag type="purple" size="md">Section 3.4.5</Tag>
          <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--ds-text-primary)' }}>
            Correlation Strength Comparator: Sign vs. Absolute Magnitude
          </span>
        </div>
        <span style={{ fontSize: '0.75rem', fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-text-muted)' }}>
          Sign = Direction | |r| = Strength
        </span>
      </div>

      <p style={{ fontSize: '0.9375rem', color: 'var(--ds-text-secondary)', lineHeight: 1.5, marginBottom: '1.25rem' }}>
        A frequent misconception is treating negative correlation as &quot;weaker&quot; simply because negative numbers are smaller algebraically.
        Test your understanding on the conceptual question below, then experiment with the two comparative coefficient sliders.
      </p>

      {/* Conceptual Challenge Question */}
      <div
        style={{
          background: 'var(--ds-bg-core)',
          padding: '1.25rem',
          borderRadius: '4px',
          border: '1px solid var(--ds-border-subtle)',
          marginBottom: '1.5rem',
        }}
      >
        <div style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--ds-text-primary)', marginBottom: '8px' }}>
          Conceptual Challenge: Which relationship possesses greater linear strength: -0.92 or +0.45?
        </div>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '0.75rem' }}>
          <Button
            size="sm"
            kind={answeredQuestion === '-0.92' ? 'primary' : 'tertiary'}
            onClick={() => setAnsweredQuestion('-0.92')}
          >
            -0.92 is Stronger
          </Button>
          <Button
            size="sm"
            kind={answeredQuestion === '+0.45' ? 'primary' : 'tertiary'}
            onClick={() => setAnsweredQuestion('+0.45')}
          >
            +0.45 is Stronger
          </Button>
          <Button
            size="sm"
            kind={answeredQuestion === 'equal' ? 'primary' : 'tertiary'}
            onClick={() => setAnsweredQuestion('equal')}
          >
            Both are Equal
          </Button>
        </div>

        {answeredQuestion && (
          <InlineNotification
            kind={answeredQuestion === '-0.92' ? 'success' : 'error'}
            title={answeredQuestion === '-0.92' ? 'Correct!' : 'Incorrect reasoning:'}
            subtitle={
              answeredQuestion === '-0.92'
                ? 'Correct! |-0.92| = 0.92, whereas |+0.45| = 0.45. The negative sign only signifies an inverse downward direction—the linear association is far tighter.'
                : 'Strength is determined by absolute magnitude |r|, NOT algebraic sign. |-0.92| = 0.92 is much larger than |+0.45| = 0.45.'
            }
          />
        )}
      </div>

      {/* Dynamic Two-Slider Comparator */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.5rem',
          marginBottom: '1.5rem',
        }}
      >
        {/* Slider 1 */}
        <div style={{ background: 'var(--ds-bg-core)', padding: '1.25rem', borderRadius: '4px', border: '1px solid var(--ds-border-subtle)' }}>
          <Slider
            id="r1-comparator-slider"
            labelText="Coefficient A (r1)"
            min={-1.0}
            max={1.0}
            step={0.01}
            value={r1}
            onChange={(e) => {
              if (typeof e.value === 'number') setR1(parseFloat(e.value.toFixed(2)));
            }}
          />
          <div style={{ marginTop: '0.75rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.8125rem', color: 'var(--ds-text-secondary)' }}>Direction: {r1 > 0 ? 'Positive (+)' : r1 < 0 ? 'Negative (-)' : 'Zero'}</span>
            <span style={{ fontSize: '0.8125rem', fontFamily: 'var(--ds-font-mono)', fontWeight: 600, color: 'var(--ds-blue)' }}>
              Magnitude: |{r1}| = {mag1.toFixed(2)}
            </span>
          </div>
        </div>

        {/* Slider 2 */}
        <div style={{ background: 'var(--ds-bg-core)', padding: '1.25rem', borderRadius: '4px', border: '1px solid var(--ds-border-subtle)' }}>
          <Slider
            id="r2-comparator-slider"
            labelText="Coefficient B (r2)"
            min={-1.0}
            max={1.0}
            step={0.01}
            value={r2}
            onChange={(e) => {
              if (typeof e.value === 'number') setR2(parseFloat(e.value.toFixed(2)));
            }}
          />
          <div style={{ marginTop: '0.75rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.8125rem', color: 'var(--ds-text-secondary)' }}>Direction: {r2 > 0 ? 'Positive (+)' : r2 < 0 ? 'Negative (-)' : 'Zero'}</span>
            <span style={{ fontSize: '0.8125rem', fontFamily: 'var(--ds-font-mono)', fontWeight: 600, color: 'var(--ds-blue)' }}>
              Magnitude: |{r2}| = {mag2.toFixed(2)}
            </span>
          </div>
        </div>
      </div>

      {/* Comparison Outcome Card */}
      <div
        style={{
          padding: '1.25rem',
          background: 'var(--ds-bg-core)',
          borderRadius: '4px',
          borderLeft: '4px solid var(--ds-blue)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '12px',
        }}
      >
        <div>
          <div style={{ fontSize: '0.75rem', color: 'var(--ds-text-muted)', textTransform: 'uppercase', marginBottom: '4px' }}>
            Magnitude Comparison Verdict
          </div>
          <div style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--ds-text-primary)' }}>
            {stronger === 'Equal'
              ? `Both coefficients have identical linear association strength (|${mag1.toFixed(2)}|).`
              : stronger === 'r1'
              ? `Coefficient A (${r1 > 0 ? `+${r1}` : r1}) is stronger in linear association than Coefficient B (${r2 > 0 ? `+${r2}` : r2}) because |${r1}| (${mag1.toFixed(2)}) > |${r2}| (${mag2.toFixed(2)}).`
              : `Coefficient B (${r2 > 0 ? `+${r2}` : r2}) is stronger in linear association than Coefficient A (${r1 > 0 ? `+${r1}` : r1}) because |${r2}| (${mag2.toFixed(2)}) > |${r1}| (${mag1.toFixed(2)}).`}
          </div>
        </div>

        <Tag type={stronger === 'Equal' ? 'gray' : 'blue'} size="lg">
          {stronger === 'Equal' ? 'Equal Strength' : stronger === 'r1' ? 'A is Stronger' : 'B is Stronger'}
        </Tag>
      </div>
    </div>
  );
}
