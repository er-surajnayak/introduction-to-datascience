'use client';

import React, { useState } from 'react';
import { Button, Tag } from '@carbon/react';

type DataKind = 'cross-sectional' | 'time-series' | 'panel';

const DATA_KINDS: Record<
  DataKind,
  { title: string; badge: string; desc: string; examLine: string; color: string }
> = {
  'cross-sectional': {
    title: 'Cross-Sectional',
    badge: 'Many Entities • 1 Time',
    desc: 'A single snapshot of different students taken on the same exam day.',
    examLine: 'Rows are independent → safe to shuffle.',
    color: 'var(--ds-blue)',
  },
  'time-series': {
    title: 'Time Series',
    badge: '1 Entity • Many Times',
    desc: 'Daily coffee sales of one campus café tracked across 30 consecutive days.',
    examLine: 'Rows depend on prior rows → NEVER shuffle.',
    color: 'var(--ds-cyan)',
  },
  panel: {
    title: 'Panel / Longitudinal',
    badge: 'Many Entities • Many Times',
    desc: 'Daily sales tracked across 12 campus cafés simultaneously over a semester.',
    examLine: 'Split by time (and optionally group by entity).',
    color: 'var(--ds-purple)',
  },
};

const TIMELINE = [
  { day: 'D1', role: 'train', val: 48 },
  { day: 'D2', role: 'train', val: 52 },
  { day: 'D3', role: 'train', val: 58 },
  { day: 'D4', role: 'train', val: 61 },
  { day: 'D5', role: 'train', val: 67 },
  { day: 'D6', role: 'train', val: 72 },
  { day: 'D7', role: 'train', val: 78 },
  { day: 'D8', role: 'test', val: 84 },
  { day: 'D9', role: 'test', val: 90 },
  { day: 'D10', role: 'test', val: 95 },
];

const SHUFFLED_ORDER = [0, 8, 2, 7, 4, 9, 1, 5, 3, 6];

export function TimeSeriesVsCrossSectionCards() {
  const [kind, setKind] = useState<DataKind>('time-series');
  const [splitMode, setSplitMode] = useState<'chronological' | 'shuffled'>('chronological');

  const ordered = splitMode === 'chronological' ? TIMELINE : SHUFFLED_ORDER.map((i) => TIMELINE[i]);
  const info = DATA_KINDS[kind];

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
          <Tag type="cyan" size="sm">Visual Guide 4.1A</Tag>
          <span style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--ds-text-primary)' }}>
            Data Shapes &amp; Why Shuffling Leaks the Future
          </span>
        </div>
        <span style={{ fontSize: '0.72rem', fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-text-muted)' }}>
          Click to compare
        </span>
      </div>

      {/* 3 Compact Selector Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.75rem', marginBottom: '1.25rem' }}>
        {(Object.keys(DATA_KINDS) as DataKind[]).map((k) => {
          const item = DATA_KINDS[k];
          const active = kind === k;
          return (
            <button
              key={k}
              onClick={() => setKind(k)}
              style={{
                textAlign: 'left',
                padding: '0.85rem 1rem',
                borderRadius: '4px',
                border: active ? `1px solid ${item.color}` : '1px solid var(--ds-border-subtle)',
                background: active ? 'var(--ds-bg-core)' : 'transparent',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
            >
              <div style={{ fontSize: '0.7rem', fontFamily: 'var(--ds-font-mono)', color: item.color, marginBottom: '2px' }}>
                {item.badge}
              </div>
              <div style={{ fontSize: '0.92rem', fontWeight: 600, color: 'var(--ds-text-primary)', marginBottom: '4px' }}>
                {item.title}
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--ds-text-secondary)', lineHeight: 1.4 }}>
                {item.desc}
              </div>
            </button>
          );
        })}
      </div>

      <div
        style={{
          padding: '0.65rem 0.9rem',
          borderLeft: `3px solid ${info.color}`,
          background: 'var(--ds-bg-core)',
          fontSize: '0.82rem',
          color: 'var(--ds-text-primary)',
          marginBottom: '1.25rem',
        }}
      >
        <strong>Exam Key:</strong> {info.examLine}
      </div>

      {/* Animated Split Leakage Visualizer */}
      <div style={{ background: 'var(--ds-bg-core)', borderRadius: '4px', border: '1px solid var(--ds-border-subtle)', padding: '1rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '0.75rem' }}>
          <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--ds-text-primary)' }}>
            Train/Test Split Simulator (10-Day Timeline)
          </span>
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            <Button size="sm" kind={splitMode === 'chronological' ? 'primary' : 'tertiary'} onClick={() => setSplitMode('chronological')}>
              Chronological Split
            </Button>
            <Button size="sm" kind={splitMode === 'shuffled' ? 'danger' : 'tertiary'} onClick={() => setSplitMode('shuffled')}>
              Random Shuffle (Leak!)
            </Button>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(10, minmax(0, 1fr))', gap: '6px', alignItems: 'end', height: '90px' }}>
          {ordered.map((slot, idx) => {
            const isTest = slot.role === 'test';
            const leaked = splitMode === 'shuffled' && isTest && idx < 7;
            return (
              <div
                key={`${splitMode}-${slot.day}`}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  height: '100%',
                  justifyContent: 'flex-end',
                  transition: 'all 0.35s ease',
                }}
              >
                <div
                  style={{
                    width: '100%',
                    height: `${slot.val}%`,
                    borderRadius: '3px 3px 0 0',
                    background: leaked ? 'var(--ds-amber)' : isTest ? 'var(--ds-purple)' : 'var(--ds-cyan)',
                    transition: 'height 0.35s ease, background 0.35s ease',
                    opacity: 0.92,
                  }}
                />
                <span style={{ fontSize: '0.65rem', fontFamily: 'var(--ds-font-mono)', color: leaked ? 'var(--ds-amber)' : 'var(--ds-text-muted)', marginTop: '3px' }}>
                  {slot.day}
                </span>
              </div>
            );
          })}
        </div>

        <div style={{ display: 'flex', gap: '1rem', fontSize: '0.75rem', marginTop: '0.75rem', flexWrap: 'wrap', color: 'var(--ds-text-secondary)' }}>
          <span style={{ color: 'var(--ds-cyan)' }}>■ Train (Past D1–D7)</span>
          <span style={{ color: 'var(--ds-purple)' }}>■ Test (Future D8–D10)</span>
          {splitMode === 'shuffled' ? (
            <span style={{ color: 'var(--ds-amber)', fontWeight: 600 }}>
              ⚠ Future days leaked into training slots!
            </span>
          ) : (
            <span style={{ color: 'var(--ds-emerald)', fontWeight: 600 }}>
              ✓ Strict past → future boundary preserved
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
