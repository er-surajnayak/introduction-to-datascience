'use client';

import React, { useEffect, useState } from 'react';
import { Button, Tag } from '@carbon/react';
import { computeACF, scaleLinear } from './timeSeriesMath';

const WAVE = [10, 14, 18, 15, 11, 8, 11, 16, 20, 16, 12, 9, 13, 17, 21, 18];

export function LagShiftVisualizer() {
  const [lag, setLag] = useState<number>(1);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const acf = computeACF(WAVE, 8);

  useEffect(() => {
    if (!isPlaying) return;
    const id = setInterval(() => {
      setLag((prev) => {
        if (prev >= 8) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 900);
    return () => clearInterval(id);
  }, [isPlaying]);

  const w = 680;
  const h = 165;
  const pad = { top: 20, right: 20, bottom: 24, left: 26 };
  const plotW = w - pad.left - pad.right;
  const stepX = plotW / (WAVE.length + 7);

  const yTop = (v: number) => scaleLinear(v, 6, 24, 72, pad.top);
  const yBot = (v: number) => scaleLinear(v, 6, 24, h - pad.bottom, 92);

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
          <Tag type="cyan" size="sm">Animated Guide 4.6A</Tag>
          <span style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--ds-text-primary)' }}>
            How Autocorrelation Works: Sliding Copy by Lag k
          </span>
        </div>
        <Tag type={Math.abs(acf[lag]) > 0.4 ? 'green' : 'cool-gray'} size="sm">
          ACF(lag {lag}) = {acf[lag].toFixed(3)}
        </Tag>
      </div>

      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '0.9rem' }}>
        <Button
          size="sm"
          kind="primary"
          onClick={() => {
            if (lag >= 8) setLag(0);
            setIsPlaying((p) => !p);
          }}
        >
          {isPlaying ? 'Pause Shift' : 'Play Lag 0 → 8'}
        </Button>
        <Button size="sm" kind="tertiary" disabled={lag >= 8} onClick={() => setLag((l) => Math.min(8, l + 1))}>
          Shift +1
        </Button>
        <Button size="sm" kind="ghost" onClick={() => { setIsPlaying(false); setLag(0); }}>
          Reset (k=0)
        </Button>
      </div>

      <div style={{ background: 'var(--ds-bg-core)', borderRadius: '4px', border: '1px solid var(--ds-border-subtle)', padding: '0.75rem' }}>
        <svg viewBox={`0 0 ${w} ${h}`} style={{ width: '100%', height: 'auto', display: 'block' }}>
          {/* Vertical overlap connectors */}
          {WAVE.map((_, i) => {
            const j = i - lag;
            if (j < 0 || j >= WAVE.length) return null;
            const x = pad.left + i * stepX;
            return (
              <line
                key={`c-${i}`}
                x1={x}
                y1={yTop(WAVE[i])}
                x2={x}
                y2={yBot(WAVE[j])}
                stroke="var(--ds-amber)"
                strokeWidth="1"
                opacity="0.45"
              />
            );
          })}

          {/* Original top series */}
          <polyline
            fill="none"
            stroke="var(--ds-cyan)"
            strokeWidth="2.2"
            points={WAVE.map((v, i) => `${pad.left + i * stepX},${yTop(v)}`).join(' ')}
          />
          {WAVE.map((v, i) => (
            <circle key={`t-${i}`} cx={pad.left + i * stepX} cy={yTop(v)} r="3.2" fill="var(--ds-cyan)" />
          ))}

          {/* Shifted bottom copy */}
          <polyline
            fill="none"
            stroke="var(--ds-teal)"
            strokeWidth="2.2"
            points={WAVE.map((v, i) => `${pad.left + (i + lag) * stepX},${yBot(v)}`).join(' ')}
            style={{ transition: 'all 0.35s ease' }}
          />
          {WAVE.map((v, i) => (
            <circle
              key={`b-${i}`}
              cx={pad.left + (i + lag) * stepX}
              cy={yBot(v)}
              r="3.2"
              fill="var(--ds-teal)"
              style={{ transition: 'cx 0.35s ease' }}
            />
          ))}
        </svg>
        <div style={{ display: 'flex', gap: '1rem', fontSize: '0.75rem', marginTop: '0.5rem', flexWrap: 'wrap', color: 'var(--ds-text-muted)' }}>
          <span style={{ color: 'var(--ds-cyan)' }}>━━ Original y_t</span>
          <span style={{ color: 'var(--ds-teal)' }}>━━ Shifted copy y_{'{t−'}{lag}{'}'}</span>
          <span style={{ color: 'var(--ds-amber)' }}>┃ Overlapping pairs correlated ({WAVE.length - lag} pairs)</span>
        </div>
      </div>
    </div>
  );
}
