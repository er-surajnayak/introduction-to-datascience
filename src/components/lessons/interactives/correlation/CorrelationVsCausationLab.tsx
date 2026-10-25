'use client';

import React, { useState } from 'react';
import { Button, Tag, InlineNotification } from '@carbon/react';
import { DecisionTree, CheckmarkOutline, MisuseOutline } from '@carbon/icons-react';

interface CausationScenario {
  id: string;
  claim: string;
  observedCorrelation: string;
  proposedConclusion: string;
  correctClassification: 'unsupported' | 'supported' | 'insufficient';
  confounder: string;
  explanation: string;
}

const CAUSATION_SCENARIOS: CausationScenario[] = [
  {
    id: 'sleep-marks',
    claim: 'Sleep Duration vs. Examination Marks',
    observedCorrelation: 'r = +0.72 between hours of sleep and exam grades.',
    proposedConclusion: 'Sleeping 10 hours every night guarantees higher examination marks.',
    correctClassification: 'unsupported',
    confounder: 'Study efficiency, overall health, and lower stress levels.',
    explanation:
      'Causal claim unsupported. While well-rested students often perform well, sleep alone does not generate knowledge. Confounding factors like disciplined time management and low stress facilitate both adequate sleep and diligent studying.',
  },
  {
    id: 'ice-cream-drowning',
    claim: 'Ice Cream Sales vs. Drowning Incidents',
    observedCorrelation: 'r = +0.84 between coastal ice cream sales and beach drownings.',
    proposedConclusion: 'Consuming ice cream causes muscle cramps leading to swimming drownings.',
    correctClassification: 'unsupported',
    confounder: 'Hot summer weather and beach attendance.',
    explanation:
      'Causal claim unsupported. High ambient temperatures independently drive both ice cream consumption and millions of swimmers into the ocean (which increases exposure to drowning risk). Ice cream does not cause drownings.',
  },
  {
    id: 'firefighters-damage',
    claim: 'Fire Trucks Dispatched vs. Building Damage',
    observedCorrelation: 'r = +0.89 between number of fire engines sent and total structural damage.',
    proposedConclusion: 'Sending more fire trucks causes greater structural destruction.',
    correctClassification: 'unsupported',
    confounder: 'Size and severity of the fire.',
    explanation:
      'Causal claim unsupported. Massive structural fires require the city to dispatch 15 engines; small kitchen fires only require 1. The fire severity is the underlying cause of both the large emergency response and the heavy damage.',
  },
  {
    id: 'hospital-mortality',
    claim: 'Medication Doses vs. Patient Mortality',
    observedCorrelation: 'r = +0.65 between number of IV medications received and mortality risk.',
    proposedConclusion: 'Administering life-saving medicine is lethal to hospital patients.',
    correctClassification: 'unsupported',
    confounder: 'Underlying illness severity.',
    explanation:
      'Causal claim unsupported (Confounding by indication). Critically ill ICU patients require complex multi-drug regimens, whereas patients with minor sprains receive few drugs. Patient sickness severity drives both medication volume and mortality.',
  },
];

export function CorrelationVsCausationLab() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const scenario = CAUSATION_SCENARIOS[activeIdx];
  const currentAnswer = answers[scenario.id];

  const handleSelect = (choice: 'unsupported' | 'supported' | 'insufficient') => {
    setAnswers((prev) => ({ ...prev, [scenario.id]: choice }));
  };

  const isAnswered = !!currentAnswer;
  const isCorrect = currentAnswer === scenario.correctClassification;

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
          <Tag type="purple" size="md">Section 3.4.15</Tag>
          <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--ds-text-primary)' }}>
            Correlation or Causation? The Confounder Detective Activity
          </span>
        </div>
        <span style={{ fontSize: '0.75rem', fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-text-muted)' }}>
          Scenario {activeIdx + 1} of {CAUSATION_SCENARIOS.length}
        </span>
      </div>

      <p style={{ fontSize: '0.9375rem', color: 'var(--ds-text-secondary)', lineHeight: 1.5, marginBottom: '1.25rem' }}>
        Every observed statistical correlation between X and Y can stem from: (1) X causes Y, (2) Y causes X, (3) a confounding third variable Z causes both, or (4) coincidental random alignment. Evaluate the claim below:
      </p>

      {/* Scenario Tabs */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '1.25rem', flexWrap: 'wrap' }}>
        {CAUSATION_SCENARIOS.map((s, idx) => (
          <Button
            key={s.id}
            size="sm"
            kind={activeIdx === idx ? 'primary' : 'tertiary'}
            onClick={() => setActiveIdx(idx)}
          >
            Scenario {idx + 1}
          </Button>
        ))}
      </div>

      {/* Scenario Card */}
      <div
        style={{
          background: 'var(--ds-bg-core)',
          padding: '1.25rem',
          borderRadius: '4px',
          border: '1px solid var(--ds-border-subtle)',
          marginBottom: '1.25rem',
        }}
      >
        <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--ds-text-primary)', marginBottom: '8px' }}>
          {scenario.claim}
        </div>
        <div style={{ fontSize: '0.875rem', fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-blue)', marginBottom: '8px' }}>
          Observation: {scenario.observedCorrelation}
        </div>
        <div style={{ fontSize: '0.9375rem', color: 'var(--ds-text-primary)', fontStyle: 'italic', marginBottom: '1rem', padding: '0.75rem', background: 'var(--ds-bg-surface)', borderRadius: '4px', borderLeft: '3px solid var(--ds-magenta)' }}>
          &quot;{scenario.proposedConclusion}&quot;
        </div>

        {/* Action Choice Buttons */}
        <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--ds-text-muted)', marginBottom: '8px' }}>
          Evaluate this conclusion:
        </div>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <Button
            size="sm"
            kind={currentAnswer === 'unsupported' ? 'primary' : 'tertiary'}
            onClick={() => handleSelect('unsupported')}
          >
            Causal Claim Unsupported (Confounded / Association Only)
          </Button>
          <Button
            size="sm"
            kind={currentAnswer === 'supported' ? 'primary' : 'tertiary'}
            onClick={() => handleSelect('supported')}
          >
            Causal Claim Fully Supported
          </Button>
          <Button
            size="sm"
            kind={currentAnswer === 'insufficient' ? 'primary' : 'tertiary'}
            onClick={() => handleSelect('insufficient')}
          >
            Insufficient Information
          </Button>
        </div>
      </div>

      {/* Evaluation Feedback */}
      {isAnswered && (
        <div>
          <InlineNotification
            kind={isCorrect ? 'success' : 'error'}
            title={isCorrect ? 'Correct Critical Evaluation!' : 'Caution on Causality:'}
            subtitle={
              isCorrect
                ? 'Correct! Observational correlation alone cannot substantiate a direct causal mechanism.'
                : 'A high correlation coefficient is NOT proof of causality. Confounding variables easily produce spurious correlations.'
            }
            style={{ marginBottom: '0.75rem' }}
          />

          <div style={{ background: 'var(--ds-bg-core)', padding: '1rem', borderRadius: '4px', borderLeft: '3px solid var(--ds-teal)', fontSize: '0.8125rem', color: 'var(--ds-text-secondary)', lineHeight: 1.5 }}>
            <div style={{ fontWeight: 600, color: 'var(--ds-text-primary)', marginBottom: '4px' }}>
              Identified Confounder (Variable Z): {scenario.confounder}
            </div>
            <div>{scenario.explanation}</div>
          </div>
        </div>
      )}
    </div>
  );
}
