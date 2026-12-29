'use client';

import React, { useState } from 'react';
import { Button, Tag } from '@carbon/react';
import { buildPolylinePath, scaleLinear } from './timeSeriesMath';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'];
const RAW = [42, 46, 55, 68, 82, 95, 108, 118, 90];
const SEASONAL = [-32, -30, -24, -14, -2, 8, 19, 26, -8];
const ADJUSTED = RAW.map((v, i) => v - SEASONAL[i]);

export function SeasonalAdjustmentDemo() {
  const [adjusted, setAdjusted] = useState(false);

  const active = adjusted ? ADJUSTED : RAW;
  const augVal = active[7];
  const sepVal = active[8];
  const pctChange = ((sepVal - augVal) / augVal) * 100;

  const w = 680;
  const h = 180;
  const pad = { top: 20, right: 24, bottom: 26, left: 42 };
  const xOf = (i: number) => scaleLinear(i, 0, MONTHS.length - 1, pad.left, w - pad.right);
  const yOf = (v: number) => scaleLinear(v, 30, 125, h - pad.bottom, pad.top);

  const rawPath = buildPolylinePath(RAW.map((v, i) => ({ x: xOf(i), y: yOf(v) })));
  const activePath = buildPolylinePath(active.map((v, i) => ({ x: xOf(i), y: yOf(v) })));

  return (
    <div
      className="ds-glass-panel"
      style={{
        padding: '1.5rem',
        borderRadius: '4px',
        border: '1px solid var(--ds-border-subtle)',
        marginBottom: '1.75rem',
        background: 'var(--ds-bg-surface)',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '0.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <Tag type="warm-gray" size="sm" style={{ background: 'var(--ds-amber-dim)', color: 'var(--ds-amber)' }}>Case Study 4.5B</Tag>
          <span style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--ds-text-primary)' }}>
            Did Ice Cream Sales Really Crash in September?
          </span>
        </div>
        <Tag type={adjusted ? 'green' : 'warm-gray'} size="sm">
          Aug → Sep: {pctChange >= 0 ? `+${pctChange.toFixed(1)}%` : `${pctChange.toFixed(1)}%`}
        </Tag>
      </div>

      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '0.9rem' }}>
        <Button size="sm" kind={!adjusted ? 'primary' : 'tertiary'} onClick={() => setAdjusted(false)}>
          Raw Sales (Misleading Drop!)
        </Button>
        <Button size="sm" kind={adjusted ? 'primary' : 'tertiary'} onClick={() => setAdjusted(true)}>
          Seasonally Adjusted (Y − S)
        </Button>
      </div>

      <div style={{ background: 'var(--ds-bg-core)', borderRadius: '4px', border: '1px solid var(--ds-border-subtle)', padding: '0.75rem' }}>
        <svg viewBox={`0 0 ${w} ${h}`} style={{ width: '100%', height: 'auto', display: 'block' }}>
          <path d={rawPath} fill="none" stroke="var(--ds-text-muted)" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.55" />
          <path d={activePath} fill="none" stroke={adjusted ? 'var(--ds-emerald)' : 'var(--ds-amber)'} strokeWidth="2.8" />
          {MONTHS.map((m, i) => (
            <g key={m}>
              <circle cx={xOf(i)} cy={yOf(active[i])} r={i === 8 ? 5.5 : 3.4} fill={adjusted ? 'var(--ds-emerald)' : 'var(--ds-amber)'} />
              <text x={xOf(i)} y={h - 6} textAnchor="middle" fontSize="9.5" fill="var(--ds-text-muted)" fontFamily="var(--ds-font-mono)">
                {m}
              </text>
            </g>
          ))}
        </svg>
        <div style={{ fontSize: '0.82rem', color: adjusted ? 'var(--ds-emerald)' : 'var(--ds-amber)', marginTop: '0.5rem', fontWeight: 500 }}>
          {adjusted
            ? `True story: Once summer seasonality is removed, September actually GREW +${pctChange.toFixed(1)}% above August!`
            : `Raw sales plunged ${pctChange.toFixed(1)}% from August (118) to September (90) — making the CEO panic unnecessarily.`}
        </div>
      </div>
    </div>
  );
}
