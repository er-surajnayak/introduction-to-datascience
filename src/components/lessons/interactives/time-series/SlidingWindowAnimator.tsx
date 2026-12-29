'use client';

import React, { useEffect, useState } from 'react';
import { Button, Tag } from '@carbon/react';
import { computeSMA, scaleLinear } from './timeSeriesMath';

const DEMO_SERIES = [42, 45, 44, 48, 46, 51, 49, 53, 88, 56, 54, 58];
const WINDOW_K = 4;

export function SlidingWindowAnimator() {
  const [step, setStep] = useState<number>(WINDOW_K - 1);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const smaAll = computeSMA(DEMO_SERIES, WINDOW_K);

  useEffect(() => {
    if (!isPlaying) return;
    const id = setInterval(() => {
      setStep((prev) => {
        if (prev >= DEMO_SERIES.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 850);
    return () => clearInterval(id);
  }, [isPlaying]);

  const winStart = Math.max(0, step - WINDOW_K + 1);
  const currentSlice = DEMO_SERIES.slice(winStart, step + 1);
  const currentAvg = smaAll[step];
  const hasSpikeInside = winStart <= 8 && step >= 8;

  const width = 680;
  const height = 195;
  const pad = { top: 22, right: 20, bottom: 26, left: 42 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const xOf = (i: number) => scaleLinear(i, 0, DEMO_SERIES.length - 1, pad.left, pad.left + plotW);
  const yOf = (v: number) => scaleLinear(v, 34, 96, pad.top + plotH, pad.top);

  const boxLeft = xOf(winStart) - 14;
  const boxRight = xOf(step) + 14;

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
          <Tag type="blue" size="sm">Animated Guide 4.3A</Tag>
          <span style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--ds-text-primary)' }}>
            Sliding Window Animator: Watch the Day-9 Spike Ghost Echo
          </span>
        </div>
        <span style={{ fontSize: '0.75rem', fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-teal)' }}>
          Window: D{winStart + 1}–D{step + 1} | SMA = {currentAvg?.toFixed(1)}
        </span>
      </div>

      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '0.9rem', alignItems: 'center' }}>
        <Button
          size="sm"
          kind="primary"
          onClick={() => {
            if (step >= DEMO_SERIES.length - 1) setStep(WINDOW_K - 1);
            setIsPlaying((p) => !p);
          }}
        >
          {isPlaying ? 'Pause' : 'Play Window'}
        </Button>
        <Button
          size="sm"
          kind="tertiary"
          disabled={step >= DEMO_SERIES.length - 1}
          onClick={() => {
            setIsPlaying(false);
            setStep((s) => Math.min(DEMO_SERIES.length - 1, s + 1));
          }}
        >
          Step +1
        </Button>
        <Button
          size="sm"
          kind="ghost"
          onClick={() => {
            setIsPlaying(false);
            setStep(WINDOW_K - 1);
          }}
        >
          Reset
        </Button>
        {hasSpikeInside && (
          <Tag type="warm-gray" size="sm">
            ⚠ Day-9 Spike (88) inside window!
          </Tag>
        )}
      </div>

      <div style={{ background: 'var(--ds-bg-core)', borderRadius: '4px', border: '1px solid var(--ds-border-subtle)', padding: '0.75rem', marginBottom: '0.75rem' }}>
        <svg viewBox={`0 0 ${width} ${height}`} style={{ width: '100%', height: 'auto', display: 'block' }}>
          {/* Highlighted sliding box */}
          <rect
            x={boxLeft}
            y={pad.top}
            width={Math.max(20, boxRight - boxLeft)}
            height={plotH}
            rx="4"
            fill="var(--ds-cyan)"
            opacity="0.13"
            stroke="var(--ds-cyan)"
            strokeDasharray="4 3"
            style={{ transition: 'x 0.35s ease, width 0.35s ease' }}
          />

          {/* Raw series points & line */}
          <polyline
            fill="none"
            stroke="var(--ds-text-muted)"
            strokeWidth="1.5"
            points={DEMO_SERIES.map((v, i) => `${xOf(i)},${yOf(v)}`).join(' ')}
          />
          {DEMO_SERIES.map((v, i) => {
            const inside = i >= winStart && i <= step;
            return (
              <g key={i}>
                <circle
                  cx={xOf(i)}
                  cy={yOf(v)}
                  r={inside ? 5.5 : 3.2}
                  fill={i === 8 ? 'var(--ds-amber)' : inside ? 'var(--ds-cyan)' : 'var(--ds-text-muted)'}
                  style={{ transition: 'all 0.25s ease' }}
                />
                <text x={xOf(i)} y={pad.top + plotH + 16} textAnchor="middle" fontSize="9" fill={inside ? 'var(--ds-cyan)' : 'var(--ds-text-muted)'} fontFamily="var(--ds-font-mono)">
                  D{i + 1}
                </text>
              </g>
            );
          })}

          {/* Traced SMA points up to current step */}
          {smaAll.slice(0, step + 1).map((val, i) => {
            if (val === null) return null;
            return (
              <circle
                key={`s-${i}`}
                cx={xOf(i)}
                cy={yOf(val)}
                r={i === step ? 6 : 3.5}
                fill="var(--ds-teal)"
                stroke="var(--ds-bg-core)"
                strokeWidth="1.5"
              />
            );
          })}
        </svg>
      </div>

      <div style={{ fontSize: '0.82rem', fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-text-secondary)', background: 'var(--ds-bg-core)', padding: '0.65rem 0.9rem', borderRadius: '4px' }}>
        SMA(D{step + 1}) = ({currentSlice.join(' + ')}) / {WINDOW_K} = <strong style={{ color: 'var(--ds-teal)' }}>{currentAvg?.toFixed(2)}</strong>
      </div>
    </div>
  );
}
