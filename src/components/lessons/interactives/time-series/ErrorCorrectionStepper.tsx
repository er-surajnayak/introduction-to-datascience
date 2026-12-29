'use client';

import React, { useEffect, useState } from 'react';
import { Button, Slider, Tag } from '@carbon/react';
import { scaleLinear } from './timeSeriesMath';

const ACTUALS = [50, 58, 54, 66, 62, 74, 70, 82];

export function ErrorCorrectionStepper() {
  const [alpha, setAlpha] = useState<number>(0.4);
  const [step, setStep] = useState<number>(3);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    if (!isPlaying) return;
    const id = setInterval(() => {
      setStep((prev) => {
        if (prev >= ACTUALS.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 900);
    return () => clearInterval(id);
  }, [isPlaying]);

  const levels: number[] = [ACTUALS[0]];
  for (let i = 1; i < ACTUALS.length; i++) {
    levels.push(levels[i - 1] + alpha * (ACTUALS[i] - levels[i - 1]));
  }

  const prevLevel = levels[Math.max(0, step - 1)];
  const actualVal = ACTUALS[step];
  const err = actualVal - prevLevel;
  const nudge = alpha * err;
  const newLevel = prevLevel + nudge;

  const width = 680;
  const height = 185;
  const pad = { top: 20, right: 20, bottom: 26, left: 42 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const xOf = (i: number) => scaleLinear(i, 0, ACTUALS.length - 1, pad.left, pad.left + plotW);
  const yOf = (v: number) => scaleLinear(v, 42, 90, pad.top + plotH, pad.top);

  return (
    <div
      className="ds-glass-panel"
      style={{
        padding: '1.5rem',
        borderRadius: '4px',
        border: '1px solid var(--ds-border-subtle)',
        marginBottom: '1.5rem',
        background: 'var(--ds-bg-surface)',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '0.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <Tag type="purple" size="sm">Animated Guide 4.4A</Tag>
          <span style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--ds-text-primary)' }}>
            SES Error-Correction Stepper: ℓ_t = ℓ_{'{t−1}'} + α(y_t − ℓ_{'{t−1}'})
          </span>
        </div>
        <span style={{ fontSize: '0.74rem', fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-cyan)' }}>
          Step t = {step + 1} / {ACTUALS.length}
        </span>
      </div>

      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '0.9rem' }}>
        <Button
          size="sm"
          kind="primary"
          onClick={() => {
            if (step >= ACTUALS.length - 1) setStep(1);
            setIsPlaying((p) => !p);
          }}
        >
          {isPlaying ? 'Pause' : 'Play Update'}
        </Button>
        <Button
          size="sm"
          kind="tertiary"
          disabled={step >= ACTUALS.length - 1}
          onClick={() => {
            setIsPlaying(false);
            setStep((s) => Math.min(ACTUALS.length - 1, s + 1));
          }}
        >
          Next t+1
        </Button>
        <Button
          size="sm"
          kind="ghost"
          onClick={() => {
            setIsPlaying(false);
            setStep(1);
          }}
        >
          Reset
        </Button>
      </div>

      <div style={{ background: 'var(--ds-bg-core)', padding: '0.85rem 1.1rem', borderRadius: '4px', border: '1px solid var(--ds-border-subtle)', marginBottom: '0.9rem' }}>
        <Slider
          id="ts-err-alpha"
          labelText={`Learning / Smoothing Rate α = ${alpha.toFixed(2)} (moves ${(alpha * 100).toFixed(0)}% toward surprise)`}
          min={0.1}
          max={0.9}
          step={0.1}
          value={alpha}
          onChange={(e) => typeof e.value === 'number' && setAlpha(Number(e.value.toFixed(2)))}
        />
      </div>

      <div style={{ background: 'var(--ds-bg-core)', borderRadius: '4px', border: '1px solid var(--ds-border-subtle)', padding: '0.75rem', marginBottom: '0.75rem' }}>
        <svg viewBox={`0 0 ${width} ${height}`} style={{ width: '100%', height: 'auto', display: 'block' }}>
          {/* Error arrow at current step */}
          {step >= 1 && (
            <line
              x1={xOf(step)}
              y1={yOf(prevLevel)}
              x2={xOf(step)}
              y2={yOf(actualVal)}
              stroke="var(--ds-amber)"
              strokeWidth="2.5"
              strokeDasharray="4 3"
              style={{ transition: 'all 0.3s ease' }}
            />
          )}

          {/* Actual line */}
          <polyline
            fill="none"
            stroke="var(--ds-cyan)"
            strokeWidth="2"
            points={ACTUALS.map((v, i) => `${xOf(i)},${yOf(v)}`).join(' ')}
          />
          {ACTUALS.map((v, i) => (
            <circle key={`a-${i}`} cx={xOf(i)} cy={yOf(v)} r={i === step ? 5.5 : 3.2} fill="var(--ds-cyan)" />
          ))}

          {/* Level dots up to current step */}
          {levels.slice(0, step + 1).map((lv, i) => (
            <circle
              key={`l-${i}`}
              cx={xOf(i)}
              cy={yOf(lv)}
              r={i === step ? 6 : 3.6}
              fill="var(--ds-teal)"
              stroke="var(--ds-bg-core)"
              strokeWidth="1.5"
              style={{ transition: 'all 0.3s ease' }}
            />
          ))}
        </svg>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '0.6rem', fontFamily: 'var(--ds-font-mono)', fontSize: '0.8rem' }}>
        <div style={{ background: 'var(--ds-bg-core)', padding: '0.6rem 0.75rem', borderRadius: '4px' }}>
          <div style={{ fontSize: '0.68rem', color: 'var(--ds-text-muted)' }}>Prior Forecast ℓ_{'{t−1}'}</div>
          <strong style={{ color: 'var(--ds-teal)' }}>{prevLevel.toFixed(1)}</strong>
        </div>
        <div style={{ background: 'var(--ds-bg-core)', padding: '0.6rem 0.75rem', borderRadius: '4px' }}>
          <div style={{ fontSize: '0.68rem', color: 'var(--ds-text-muted)' }}>Surprise Error (y − ℓ)</div>
          <strong style={{ color: 'var(--ds-amber)' }}>{err >= 0 ? `+${err.toFixed(1)}` : err.toFixed(1)}</strong>
        </div>
        <div style={{ background: 'var(--ds-bg-core)', padding: '0.6rem 0.75rem', borderRadius: '4px' }}>
          <div style={{ fontSize: '0.68rem', color: 'var(--ds-text-muted)' }}>Nudge (α × Error)</div>
          <strong style={{ color: 'var(--ds-purple)' }}>{nudge >= 0 ? `+${nudge.toFixed(1)}` : nudge.toFixed(1)}</strong>
        </div>
        <div style={{ background: 'var(--ds-bg-core)', padding: '0.6rem 0.75rem', borderRadius: '4px' }}>
          <div style={{ fontSize: '0.68rem', color: 'var(--ds-text-muted)' }}>New Level ℓ_t</div>
          <strong style={{ color: 'var(--ds-emerald)' }}>{newLevel.toFixed(1)}</strong>
        </div>
      </div>
    </div>
  );
}
