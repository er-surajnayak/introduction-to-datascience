'use client';

import React, { useMemo, useState } from 'react';
import { Button, Tag } from '@carbon/react';
import { buildPolylinePath, differenceSeries, mean, scaleLinear } from './timeSeriesMath';

const SMARTWATCH = [10, 14, 18, 23, 27, 34, 39, 44, 51, 56, 62, 69];
const SOLAR = [22, 25, 29, 32, 39, 41, 48, 53, 55, 63, 68, 72];

function pearson(a: number[], b: number[]): number {
  const ma = mean(a);
  const mb = mean(b);
  let num = 0;
  let da = 0;
  let db = 0;
  for (let i = 0; i < a.length; i++) {
    const xa = a[i] - ma;
    const xb = b[i] - mb;
    num += xa * xb;
    da += xa * xa;
    db += xb * xb;
  }
  return da > 0 && db > 0 ? num / Math.sqrt(da * db) : 0;
}

export function SpuriousCorrelationDemo() {
  const [differenced, setDifferenced] = useState(false);

  const { s1, s2, rVal } = useMemo(() => {
    const a = differenced ? differenceSeries(SMARTWATCH, 1) : SMARTWATCH;
    const b = differenced ? differenceSeries(SOLAR, 1) : SOLAR;
    return { s1: a, s2: b, rVal: pearson(a, b) };
  }, [differenced]);

  const width = 680;
  const height = 185;
  const pad = { top: 18, right: 20, bottom: 24, left: 42 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const all = [...s1, ...s2];
  const minV = Math.min(...all) - 1;
  const maxV = Math.max(...all) + 1;

  const p1 = buildPolylinePath(
    s1.map((v, i) => ({
      x: scaleLinear(i, 0, s1.length - 1, pad.left, pad.left + plotW),
      y: scaleLinear(v, minV, maxV, pad.top + plotH, pad.top),
    }))
  );
  const p2 = buildPolylinePath(
    s2.map((v, i) => ({
      x: scaleLinear(i, 0, s2.length - 1, pad.left, pad.left + plotW),
      y: scaleLinear(v, minV, maxV, pad.top + plotH, pad.top),
    }))
  );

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
          <Tag type="purple" size="sm">Visual Guide 4.2A</Tag>
          <span style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--ds-text-primary)' }}>
            Spurious Correlation Trap: Raw Levels vs. First Differences
          </span>
        </div>
        <Tag type={differenced ? 'green' : 'warm-gray'} size="sm">
          Pearson r = {rVal >= 0 ? `+${rVal.toFixed(2)}` : rVal.toFixed(2)}
        </Tag>
      </div>

      <p style={{ fontSize: '0.86rem', color: 'var(--ds-text-secondary)', marginBottom: '0.9rem', lineHeight: 1.45 }}>
        Two unrelated series both drift upward over time. Click <strong>Apply First Difference (Δy_t)</strong> to strip out the shared trend and watch the fake correlation collapse instantly.
      </p>

      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '0.9rem' }}>
        <Button size="sm" kind={!differenced ? 'primary' : 'tertiary'} onClick={() => setDifferenced(false)}>
          Raw Trending Levels (Fake r)
        </Button>
        <Button size="sm" kind={differenced ? 'primary' : 'tertiary'} onClick={() => setDifferenced(true)}>
          First Differenced Δy_t (Truth!)
        </Button>
      </div>

      <div style={{ background: 'var(--ds-bg-core)', borderRadius: '4px', border: '1px solid var(--ds-border-subtle)', padding: '0.75rem' }}>
        <svg viewBox={`0 0 ${width} ${height}`} style={{ width: '100%', height: 'auto', display: 'block' }}>
          <path d={p1} fill="none" stroke="var(--ds-cyan)" strokeWidth="2.4" />
          <path d={p2} fill="none" stroke="var(--ds-amber)" strokeWidth="2.4" strokeDasharray="6 3" />
        </svg>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', fontSize: '0.75rem', marginTop: '0.5rem' }}>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <span style={{ color: 'var(--ds-cyan)' }}>━━ Smartwatch Sales</span>
            <span style={{ color: 'var(--ds-amber)' }}>┅┅ Solar Installations</span>
          </div>
          <span style={{ color: differenced ? 'var(--ds-emerald)' : 'var(--ds-amber)', fontWeight: 600 }}>
            {differenced
              ? `Real co-movement r = ${rVal.toFixed(2)} (virtually unrelated!)`
              : `Illusion! Shared upward drift inflates r to +${rVal.toFixed(2)}`}
          </span>
        </div>
      </div>
    </div>
  );
}
