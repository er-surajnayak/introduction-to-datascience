'use client';

/**
 * Topic41to42Visuals — small teaching interactives for Topics 4.1–4.2.
 * Design principle (Digital Interactive Notes): every animation shows
 * cause → effect — bars reorder and forecast error jumps, buckets merge,
 * a lagged copy slides and its scatter forms, a fan widens as √t.
 * No decoration; every number shown is computed from the plotted data.
 */
import React, { useState } from 'react';
import { Tag } from '@carbon/react';
import { AnimatePresence, motion } from 'framer-motion';

/* ---------- shared helpers (same pattern as Topic35to38Visuals) ---------- */

const C = {
  cyan: 'var(--ds-cyan)', teal: 'var(--ds-teal)', magenta: 'var(--ds-magenta)',
  amber: 'var(--ds-amber)', emerald: 'var(--ds-emerald)',
  text: 'var(--ds-text-primary)', sub: 'var(--ds-text-secondary)', muted: 'var(--ds-text-muted)',
  border: 'var(--ds-border-subtle)', layer: 'var(--cds-layer-01, var(--ds-bg-core))',
  layer2: 'var(--cds-layer-02, var(--ds-bg-surface))', mono: 'var(--ds-font-mono)',
};
const spring = { type: 'spring' as const, stiffness: 160, damping: 22 };

function Panel({ tag, title, intro, children }: { tag: string; title: string; intro: string; children: React.ReactNode }) {
  return (
    <section className="ds-glass-panel" style={{ background: 'var(--ds-bg-surface)', border: `1px solid ${C.border}`, borderRadius: 12, padding: '1.25rem', marginBottom: '1.5rem', color: C.text }}>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap', marginBottom: 6 }}>
        <Tag type="cyan" size="md">{tag}</Tag>
        <span style={{ fontWeight: 600, fontSize: '0.95rem' }}>{title}</span>
      </div>
      <p style={{ color: C.sub, fontSize: '0.875rem', lineHeight: 1.5, margin: '0 0 1rem' }}>{intro}</p>
      {children}
    </section>
  );
}

function BtnRow<T extends string | number>({ options, value, onPick }: {
  options: Array<{ v: T; label: string }>; value: T; onPick: (v: T) => void;
}) {
  return (
    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: '0.9rem' }}>
      {options.map((o) => (
        <motion.button key={String(o.v)} whileTap={{ scale: 0.96 }} onClick={() => onPick(o.v)}
          style={{ padding: '6px 12px', borderRadius: 999, cursor: 'pointer', fontSize: '0.8rem',
            border: `1px solid ${value === o.v ? C.cyan : C.border}`,
            background: value === o.v ? C.cyan : C.layer, color: value === o.v ? '#0b1220' : C.text,
            fontWeight: value === o.v ? 700 : 400, transition: 'background .25s, color .25s, border-color .25s' }}>
          {o.label}
        </motion.button>
      ))}
    </div>
  );
}

function SliderRow({ label, value, min, max, step, onChange, fmt }: {
  label: string; value: number; min: number; max: number; step: number;
  onChange: (v: number) => void; fmt?: (v: number) => string;
}) {
  return (
    <label style={{ display: 'block', marginBottom: '0.8rem' }}>
      <span style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: 4 }}>
        <span>{label}</span>
        <strong style={{ fontFamily: C.mono, color: C.cyan }}>{fmt ? fmt(value) : value}</strong>
      </span>
      <input type="range" min={min} max={max} step={step} value={value} aria-label={label}
        onChange={(e) => onChange(Number(e.target.value))} style={{ width: '100%', accentColor: C.cyan }} />
    </label>
  );
}

function Bar({ label, pct, color, display }: { label: string; pct: number; color: string; display: string }) {
  return (
    <div style={{ marginBottom: 8 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: C.sub, marginBottom: 3 }}>
        <span>{label}</span><span style={{ fontFamily: C.mono, color: C.text }}>{display}</span>
      </div>
      <div style={{ height: 14, background: C.layer, border: `1px solid ${C.border}`, borderRadius: 4, overflow: 'hidden' }}>
        <motion.div animate={{ width: `${Math.max(0, Math.min(100, pct))}%` }} transition={spring}
          style={{ height: '100%', background: color, borderRadius: 4 }} />
      </div>
    </div>
  );
}

function Swap({ k, children }: { k: string | number; children: React.ReactNode }) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div key={k} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }}>
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

function Note({ children, color = C.cyan }: { children: React.ReactNode; color?: string }) {
  return (
    <div style={{ background: C.layer, borderLeft: `4px solid ${color}`, borderRadius: 6, padding: '0.7rem 0.9rem', fontSize: '0.85rem', color: C.sub, lineHeight: 1.55, marginTop: '0.8rem' }}>
      {children}
    </div>
  );
}

/* ---------- math + chart helpers ---------- */

const mean = (a: number[]) => a.reduce((s, v) => s + v, 0) / a.length;
const sd = (a: number[]) => { const m = mean(a); return Math.sqrt(mean(a.map((v) => (v - m) ** 2))); };
function corr(a: number[], b: number[]): number {
  const ma = mean(a), mb = mean(b);
  const num = a.reduce((s, v, i) => s + (v - ma) * (b[i] - mb), 0);
  const den = Math.sqrt(a.reduce((s, v) => s + (v - ma) ** 2, 0) * b.reduce((s, v) => s + (v - mb) ** 2, 0));
  return den === 0 ? 0 : num / den;
}
const f1 = (v: number) => v.toFixed(1);
const f2 = (v: number) => v.toFixed(2);
const sgn = (v: number, d = 1) => `${v > 0 ? '+' : ''}${v.toFixed(d)}`;

interface LineSpec { data: number[]; color: string; offset?: number; width?: number; dash?: string; opacity?: number }

/** Multi-line SVG whose paths morph (framer-motion animates `d`) as data changes. */
function Chart({ lines, ymin, ymax, n, zero = false, band, aria }: {
  lines: LineSpec[]; ymin: number; ymax: number; n: number; zero?: boolean;
  band?: { upper: number[]; lower: number[]; color: string; offset?: number }; aria: string;
}) {
  const W = 560, H = 210, pad = 26;
  const x = (i: number) => pad + (i / Math.max(1, n - 1)) * (W - 2 * pad);
  const y = (v: number) => H - pad - ((v - ymin) / (ymax - ymin)) * (H - 2 * pad);
  const path = (data: number[], offset = 0) =>
    data.map((v, i) => `${i === 0 ? 'M' : 'L'}${x(i + offset).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  const bandPath = band
    ? `${path(band.upper, band.offset ?? 0)} ${band.lower.map((v, i) => `L${x(band.lower.length - 1 - i + (band.offset ?? 0)).toFixed(1)},${y(band.lower[band.lower.length - 1 - i]).toFixed(1)}`).join(' ')} Z`
    : '';
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={aria}
      style={{ width: '100%', display: 'block', background: C.layer, border: `1px solid ${C.border}`, borderRadius: 8 }}>
      {zero && ymin < 0 && ymax > 0 && <line x1={pad} y1={y(0)} x2={W - pad} y2={y(0)} stroke={C.border} strokeDasharray="4 3" />}
      <text x={4} y={y(ymax) + 4} fill={C.muted} fontSize={10} fontFamily={C.mono}>{f1(ymax)}</text>
      <text x={4} y={y(ymin) + 4} fill={C.muted} fontSize={10} fontFamily={C.mono}>{f1(ymin)}</text>
      {band && <motion.path animate={{ d: bandPath }} transition={spring} fill={band.color} opacity={0.16} stroke="none" />}
      {lines.map((l, i) => (
        <motion.path key={i} animate={{ d: path(l.data, l.offset ?? 0) }} transition={spring}
          fill="none" stroke={l.color} strokeWidth={l.width ?? 2.5} strokeDasharray={l.dash}
          opacity={l.opacity ?? 1} strokeLinejoin="round" strokeLinecap="round" />
      ))}
    </svg>
  );
}

function Legend({ items }: { items: Array<{ color: string; label: string }> }) {
  return (
    <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', fontSize: '0.78rem', color: C.sub, marginTop: 6 }}>
      {items.map((it) => (
        <span key={it.label} style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
          <span style={{ width: 16, height: 3, borderRadius: 2, background: it.color, display: 'inline-block' }} />{it.label}
        </span>
      ))}
    </div>
  );
}

/* ================= 4.1 Introduction to Time Series ================= */

// Café cups/day: gentle trend + weekly seasonality (deterministic, reproducible).
const CAFE = Array.from({ length: 24 }, (_, t) => Math.round(100 + 2 * t + 18 * Math.sin((t * 2 * Math.PI) / 7)));
const SHUFFLE = [7, 19, 2, 14, 0, 22, 9, 4, 17, 11, 23, 5, 15, 1, 20, 8, 12, 3, 21, 6, 18, 10, 16, 13];

export function T41Extra1() {
  const [shuffled, setShuffled] = useState(false);
  const order = shuffled ? SHUFFLE : CAFE.map((_, i) => i);
  const seq = order.map((i) => CAFE[i]);
  const mae = mean(seq.slice(1).map((v, i) => Math.abs(v - seq[i]))); // naive forecast ŷ_t = y_{t-1}
  return (
    <Panel tag="4.1 · Order matters" title="Shuffle the Days, Watch the Forecast Break"
      intro="Same 24 days of café sales. Shuffle them and yesterday stops predicting today — naive forecast error jumps.">
      <BtnRow options={[{ v: 0, label: 'Chronological order' }, { v: 1, label: 'Shuffled (like cross-sectional rows)' }]}
        value={shuffled ? 1 : 0} onPick={(v) => setShuffled(v === 1)} />
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 3, height: 130, background: C.layer, border: `1px solid ${C.border}`, borderRadius: 8, padding: '10px 10px 0' }}>
        {order.map((day) => (
          <motion.div key={day} layout transition={spring} title={`day ${day + 1}: ${CAFE[day]} cups`}
            style={{ flex: 1, height: `${(CAFE[day] / 175) * 100}%`, borderRadius: '3px 3px 0 0',
              background: shuffled ? C.magenta : C.cyan, opacity: 0.55 + (day / 24) * 0.45 }} />
        ))}
      </div>
      <div style={{ fontSize: '0.75rem', color: C.muted, margin: '4px 0 10px' }}>
        Bar darkness = how recent the day is. Ordered, darkness rises left→right; shuffled, neighbours are strangers.
      </div>
      <Bar label="Naive forecast error  MAE(|y_t − y_{t−1}|), cups" pct={(mae / 32) * 100}
        color={shuffled ? C.magenta : C.emerald} display={f1(mae)} />
      <Swap k={shuffled ? 's' : 'o'}>
        <Note color={shuffled ? C.magenta : C.emerald}>
          {shuffled
            ? 'The values never changed — only their order. Neighbouring bars no longer resemble each other, so “tomorrow ≈ today” fails. Order IS information.'
            : 'Trend + weekly rhythm make neighbours similar, so yesterday is a decent forecast of today. That dependence is what time-series models exploit.'}
        </Note>
      </Swap>
    </Panel>
  );
}

export function T41Extra2() {
  const [mode, setMode] = useState<'daily' | '2day' | 'weeklyMean' | 'weeklySum'>('daily');
  const daily = CAFE.slice(0, 14);
  const bucket = (size: number, agg: 'mean' | 'sum') =>
    Array.from({ length: daily.length / size }, (_, b) => {
      const chunk = daily.slice(b * size, (b + 1) * size);
      return agg === 'mean' ? mean(chunk) : chunk.reduce((s, v) => s + v, 0);
    });
  const bars = mode === 'daily' ? daily : mode === '2day' ? bucket(2, 'mean')
    : mode === 'weeklyMean' ? bucket(7, 'mean') : bucket(7, 'sum');
  const max = mode === 'weeklySum' ? 950 : 175;
  const labels = mode === 'daily' ? daily.map((_, i) => `d${i + 1}`)
    : mode === '2day' ? bars.map((_, i) => `d${2 * i + 1}–${2 * i + 2}`) : ['week 1', 'week 2'];
  return (
    <Panel tag="4.1 · Resampling" title="Daily → Weekly: Bars Merge, Meaning Changes"
      intro="Downsampling merges daily bars into buckets. Mean keeps the scale; sum accumulates — pick by what the metric is.">
      <BtnRow options={[
        { v: 'daily' as const, label: 'Daily (14 bars)' },
        { v: '2day' as const, label: '2-day mean' },
        { v: 'weeklyMean' as const, label: 'Weekly mean' },
        { v: 'weeklySum' as const, label: 'Weekly sum' },
      ]} value={mode} onPick={setMode} />
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 150, background: C.layer, border: `1px solid ${C.border}`, borderRadius: 8, padding: '12px 12px 0' }}>
        <AnimatePresence initial={false}>
          {bars.map((v, i) => (
            <motion.div key={`${mode}-${i}`} layout initial={{ opacity: 0, scaleY: 0.4 }} animate={{ opacity: 1, scaleY: 1 }}
              exit={{ opacity: 0, scaleY: 0.4 }} transition={spring}
              style={{ flex: 1, height: `${(v / max) * 100}%`, transformOrigin: 'bottom', borderRadius: '4px 4px 0 0',
                background: mode === 'weeklySum' ? C.amber : C.teal, position: 'relative', minHeight: 4 }}>
              <span style={{ position: 'absolute', top: -18, left: '50%', transform: 'translateX(-50%)', fontSize: '0.72rem', fontFamily: C.mono, color: C.text, whiteSpace: 'nowrap' }}>
                {Math.round(v)}
              </span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      <div style={{ display: 'flex', gap: 6, padding: '4px 12px 0' }}>
        {labels.map((l) => <span key={l} style={{ flex: 1, textAlign: 'center', fontSize: '0.68rem', color: C.muted }}>{l}</span>)}
      </div>
      <Swap k={mode}>
        <Note color={mode === 'weeklySum' ? C.amber : C.teal}>
          {mode === 'daily' && '14 daily observations: the weekly wave (weekend dip, midweek peak) is visible at this resolution.'}
          {mode === '2day' && 'resample("2D").mean(): 7 buckets. Noise smooths, but the day-of-week pattern starts to blur.'}
          {mode === 'weeklyMean' && 'resample("7D").mean(): 2 numbers, same cups/day scale. Right for rates and levels (temperature, price) — seasonality is now averaged away.'}
          {mode === 'weeklySum' && 'resample("7D").sum(): total cups per week. Cups sold is a flow — it accumulates — so sum is the honest weekly total.'}
        </Note>
      </Swap>
    </Panel>
  );
}

export function T41Extra3() {
  const [k, setK] = useState(1);
  const y = Array.from({ length: 28 }, (_, t) => 50 + 0.8 * t + 10 * Math.sin((t * 2 * Math.PI) / 7) + 2 * Math.sin(t * 2.1));
  const lagged = y.slice(0, 28 - k); // y_{t-k}, plotted shifted right by k
  const r = corr(y.slice(k), y.slice(0, 28 - k));
  const W = 300, H = 210, pad = 30;
  const lo = Math.min(...y) - 4, hi = Math.max(...y) + 4;
  const sx = (v: number) => pad + ((v - lo) / (hi - lo)) * (W - 2 * pad);
  const sy = (v: number) => H - pad - ((v - lo) / (hi - lo)) * (H - 2 * pad);
  return (
    <Panel tag="4.1 · Lags" title="Lag Explorer: Slide the Series Against Itself"
      intro="shift(k) slides a copy of the series k steps right. The scatter pairs y_t with y_{t−k}; watch its tilt change.">
      <SliderRow label="Lag k (days)" value={k} min={1} max={7} step={1} onChange={setK} fmt={(v) => `k = ${v}`} />
      <Chart aria="Series and its lagged copy" n={28} ymin={lo} ymax={hi}
        lines={[{ data: y, color: C.cyan }, { data: lagged, color: C.amber, offset: k, dash: '5 4' }]} />
      <Legend items={[{ color: C.cyan, label: 'y_t' }, { color: C.amber, label: `y_{t−${k}}  (shift(${k}))` }]} />
      <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', alignItems: 'flex-start', marginTop: 10 }}>
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Lag scatter plot"
          style={{ width: 300, maxWidth: '100%', background: C.layer, border: `1px solid ${C.border}`, borderRadius: 8 }}>
          <line x1={sx(lo + 4)} y1={sy(lo + 4)} x2={sx(hi - 4)} y2={sy(hi - 4)} stroke={C.border} strokeDasharray="4 3" />
          {y.slice(k).map((v, i) => (
            <motion.circle key={i} animate={{ cx: sx(y[i]), cy: sy(v) }} transition={spring} r={4.5}
              fill={C.teal} opacity={0.8} stroke="#fff" strokeWidth={0.7} />
          ))}
          <text x={W / 2} y={H - 6} fill={C.muted} fontSize={10} textAnchor="middle">y_t−k →</text>
          <text x={8} y={16} fill={C.muted} fontSize={10}>y_t ↑</text>
        </svg>
        <div style={{ flex: 1, minWidth: 200 }}>
          <Bar label={`corr(y_t, y_{t−${k}})`} pct={((r + 1) / 2) * 100} color={r >= 0 ? C.teal : C.magenta} display={f2(r)} />
          <Note color={k === 7 ? C.emerald : C.cyan}>
            {k === 1 && 'Yesterday strongly resembles today (r ≈ 0.72): lag-1 is a powerful feature.'}
            {k > 1 && k < 7 && 'Resemblance fades — even flips sign near half a week, when peaks pair with troughs.'}
            {k === 7 && 'Same weekday last week: r jumps back to ≈ 0.95. That rebound IS weekly seasonality announcing its period.'}
          </Note>
        </div>
      </div>
    </Panel>
  );
}

export function T41Extra4() {
  const [t, setT] = useState(4);
  const y = CAFE.slice(0, 12);
  const diffs = y.slice(1).map((v, i) => v - y[i]);
  return (
    <Panel tag="4.1 · Differences" title="The Difference Operator, One Step at a Time"
      intro="Drag t. Each level bar minus its left neighbour becomes one diff bar: Δy_t = y_t − y_{t−1}.">
      <SliderRow label="Step t" value={t} min={1} max={11} step={1} onChange={setT} fmt={(v) => `t = ${v + 1}`} />
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 4, height: 120, background: C.layer, border: `1px solid ${C.border}`, borderRadius: 8, padding: '10px 10px 0' }}>
        {y.map((v, i) => (
          <motion.div key={i} animate={{ height: `${(v / 160) * 100}%`, opacity: i === t || i === t - 1 ? 1 : 0.35 }}
            transition={spring} style={{ flex: 1, borderRadius: '3px 3px 0 0', background: i === t ? C.cyan : i === t - 1 ? C.amber : C.muted }} />
        ))}
      </div>
      <div style={{ fontSize: '0.75rem', color: C.muted, margin: '4px 0 8px' }}>Levels y_t (cups). Highlighted pair: y_{t} in cyan, y_{'t−1'} in amber.</div>
      <div style={{ position: 'relative', height: 110, background: C.layer, border: `1px solid ${C.border}`, borderRadius: 8, padding: '0 10px' }}>
        <div style={{ position: 'absolute', left: 10, right: 10, top: '50%', borderTop: `1px dashed ${C.border}` }} />
        <div style={{ display: 'flex', gap: 4, height: '100%', alignItems: 'stretch' }}>
          <div style={{ flex: 1 }} />
          {diffs.map((d, i) => {
            const h = Math.min(46, Math.abs(d) * 1.6);
            return (
              <div key={i} style={{ flex: 1, position: 'relative' }}>
                <motion.div animate={{ height: h, opacity: i + 1 === t ? 1 : i + 1 < t ? 0.75 : 0.18 }} transition={spring}
                  style={{ position: 'absolute', left: 0, right: 0, borderRadius: 3,
                    ...(d >= 0 ? { bottom: '50%' } : { top: '50%' }),
                    background: d >= 0 ? C.emerald : C.magenta }} />
              </div>
            );
          })}
        </div>
      </div>
      <div style={{ fontSize: '0.75rem', color: C.muted, margin: '4px 0 0' }}>Differences Δy_t — rises above zero, falls below. One fewer bar: the first day has no predecessor.</div>
      <Swap k={t}>
        <Note>
          <span style={{ fontFamily: C.mono }}>Δy_{t + 1} = y_{t + 1} − y_{t} = {y[t]} − {y[t - 1]} = {sgn(diffs[t - 1], 0)} cups</span>
          {diffs[t - 1] >= 0 ? ' — a day-over-day rise.' : ' — a day-over-day fall.'} In pandas: <span style={{ fontFamily: C.mono }}>df.diff(1)</span>.
        </Note>
      </Swap>
    </Panel>
  );
}

export function T41Extra5() {
  const [step, setStep] = useState(0);
  const N = 36;
  const T = Array.from({ length: N }, (_, t) => 60 + 1.1 * t);
  const S = Array.from({ length: N }, (_, t) => 12 * Math.sin((t * 2 * Math.PI) / 12));
  const Cc = Array.from({ length: N }, (_, t) => 7 * Math.sin((t * 2 * Math.PI) / 29 + 1));
  const R = Array.from({ length: N }, (_, t) => 2.6 * Math.sin(t * 2.7) + 1.8 * Math.cos(t * 4.3));
  const parts = [T, S, Cc, R];
  const names = ['Trend T_t', '+ Seasonality S_t', '+ Cycle C_t', '+ Residual R_t'];
  const total = Array.from({ length: N }, (_, t) =>
    parts.slice(0, step + 1).reduce((s, p) => s + p[t], 0));
  const eq = ['Y_t = T_t', 'Y_t = T_t + S_t', 'Y_t = T_t + S_t + C_t', 'Y_t = T_t + S_t + C_t + R_t'][step];
  return (
    <Panel tag="4.1 · Components" title="Build a Series: Stack T + S + C + R"
      intro="Add one component at a time and watch the line gain a new behaviour — direction, rhythm, wave, jitter.">
      <BtnRow options={names.map((label, i) => ({ v: i, label }))} value={step} onPick={setStep} />
      <Chart aria="Additive components stacking" n={N} ymin={35} ymax={125}
        lines={[
          ...(step >= 1 ? [{ data: T, color: C.muted, dash: '5 4', width: 1.8, opacity: 0.8 }] : []),
          { data: total, color: [C.cyan, C.teal, C.amber, C.magenta][step] },
        ]} />
      <Legend items={[
        { color: [C.cyan, C.teal, C.amber, C.magenta][step], label: eq },
        ...(step >= 1 ? [{ color: C.muted, label: 'trend alone (dashed)' }] : []),
      ]} />
      <Swap k={step}>
        <Note>
          {step === 0 && 'Trend: the long-run direction — here +1.1 units per period, nothing else moving.'}
          {step === 1 && 'Seasonality: a fixed 12-period calendar rhythm rides on the trend. Peaks you could mark on next year’s calendar.'}
          {step === 2 && 'Cycle: a slower 29-period wave with no fixed calendar — booms and slumps that drift in length.'}
          {step === 3 && 'Residual: irregular jitter left over. A good decomposition leaves R looking like structureless noise.'}
        </Note>
      </Swap>
    </Panel>
  );
}

export function T41Extra6() {
  const [mode, setMode] = useState<'regular' | 'missing' | 'irregular'>('regular');
  // day offsets of observations under each scenario
  const offsets = mode === 'regular' ? [0, 1, 2, 3, 4, 5, 6, 7]
    : mode === 'missing' ? [0, 1, 2, 4, 5, 6, 7] : [0, 0.4, 1.8, 2.1, 4.6, 5.2, 7];
  const W = 560, H = 120, pad = 34;
  const x = (d: number) => pad + (d / 7) * (W - 2 * pad);
  const gaps = offsets.slice(1).map((d, i) => d - offsets[i]);
  return (
    <Panel tag="4.1 · Frequency" title="Regular, Missing, or Irregular Timestamps?"
      intro="shift(1) means “previous row”, not “yesterday”. Switch scenarios and watch the gaps between observations.">
      <BtnRow options={[
        { v: 'regular' as const, label: 'Regular daily' },
        { v: 'missing' as const, label: 'One day missing' },
        { v: 'irregular' as const, label: 'Irregular event times' },
      ]} value={mode} onPick={setMode} />
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Timestamp spacing"
        style={{ width: '100%', display: 'block', background: C.layer, border: `1px solid ${C.border}`, borderRadius: 8 }}>
        <line x1={pad} y1={58} x2={W - pad} y2={58} stroke={C.border} strokeWidth={2} />
        {Array.from({ length: 8 }, (_, d) => (
          <g key={d}>
            <line x1={x(d)} y1={50} x2={x(d)} y2={66} stroke={C.border} />
            <text x={x(d)} y={88} fill={C.muted} fontSize={10} textAnchor="middle" fontFamily={C.mono}>Jan {d + 1}</text>
          </g>
        ))}
        {gaps.map((g, i) => (
          <motion.line key={i} animate={{ x1: x(offsets[i]), x2: x(offsets[i + 1]) }} transition={spring}
            y1={34} y2={34} stroke={Math.abs(g - 1) < 0.01 ? C.emerald : C.magenta} strokeWidth={4} strokeLinecap="round" opacity={0.75} />
        ))}
        {mode === 'missing' && (
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }}>
            <circle cx={x(3)} cy={58} r={9} fill="none" stroke={C.magenta} strokeDasharray="3 3" strokeWidth={2} />
            <text x={x(3)} y={26} fill={C.magenta} fontSize={11} textAnchor="middle" fontFamily={C.mono}>NaN</text>
          </motion.g>
        )}
        {offsets.map((d, i) => (
          <motion.circle key={i} animate={{ cx: x(d) }} transition={spring} cy={58} r={8}
            fill={C.cyan} stroke="#fff" strokeWidth={1.5} />
        ))}
      </svg>
      <div style={{ fontSize: '0.78rem', color: C.sub, marginTop: 6, fontFamily: C.mono }}>
        gaps (days): {gaps.map((g) => f1(g)).join(' · ')}
      </div>
      <Swap k={mode}>
        <Note color={mode === 'regular' ? C.emerald : C.magenta}>
          {mode === 'regular' && 'Every gap = 1 day: a regular frequency ("D"). Lag 1 truly means yesterday, rolling windows mean what you think.'}
          {mode === 'missing' && 'Jan 4 never arrived. Without asfreq("D") inserting that NaN row, shift(1) silently pairs Jan 5 with Jan 3 — a 2-day jump disguised as 1.'}
          {mode === 'irregular' && 'Events fire whenever they fire (sensors, clicks). No fixed frequency exists — resample onto a regular grid before lag/rolling features.'}
        </Note>
      </Swap>
    </Panel>
  );
}

export function T41Extra7() {
  const [pct, setPct] = useState(80);
  const [shuffled, setShuffled] = useState(false);
  const N = 20;
  const nTrain = Math.round((pct / 100) * N);
  const rank = [3, 17, 8, 12, 0, 19, 6, 14, 10, 1, 16, 5, 11, 18, 2, 9, 15, 4, 13, 7]; // fixed shuffle priority
  const isTrain = Array.from({ length: N }, (_, i) =>
    shuffled ? rank[i] < nTrain : i < nTrain);
  const firstTest = isTrain.findIndex((tr) => !tr);
  const leaked = isTrain.filter((tr, i) => tr && i > firstTest).length;
  const leakPct = nTrain === 0 ? 0 : (leaked / nTrain) * 100;
  return (
    <Panel tag="4.1 · Leakage" title="Train/Test Split: Where Does the Future Sneak In?"
      intro="Move the cutoff, then shuffle the split. Count training points that sit after the first test point — that is leakage.">
      <SliderRow label="Training share" value={pct} min={50} max={90} step={5} onChange={setPct} fmt={(v) => `${v}%`} />
      <BtnRow options={[{ v: 0, label: 'Chronological split' }, { v: 1, label: 'Shuffled split' }]}
        value={shuffled ? 1 : 0} onPick={(v) => setShuffled(v === 1)} />
      <div style={{ display: 'flex', gap: 4, background: C.layer, border: `1px solid ${C.border}`, borderRadius: 8, padding: 12 }}>
        {isTrain.map((tr, i) => (
          <motion.div key={i} animate={{ background: tr ? C.cyan : C.amber, scale: i === firstTest ? 1.18 : 1 }}
            transition={spring} title={`t=${i + 1}: ${tr ? 'train' : 'test'}`}
            style={{ flex: 1, height: 44, borderRadius: 5, display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '0.68rem', fontFamily: C.mono, color: '#0b1220', fontWeight: 700 }}>
            {i + 1}
          </motion.div>
        ))}
      </div>
      <Legend items={[{ color: C.cyan, label: 'train (past)' }, { color: C.amber, label: 'test (future)' }]} />
      <div style={{ marginTop: 10 }}>
        <Bar label="Training points after the first test point (leakage)" pct={leakPct}
          color={leakPct === 0 ? C.emerald : C.magenta} display={`${leaked} / ${nTrain} (${Math.round(leakPct)}%)`} />
      </div>
      <Swap k={shuffled ? 's' : 'c'}>
        <Note color={shuffled ? C.magenta : C.emerald}>
          {shuffled
            ? 'Shuffled: the model trains on days after the days it is “tested” on. Validation looks brilliant; the real future, unseen, is not.'
            : 'Chronological: every training day precedes every test day — exactly the situation at forecast time. Leakage = 0 by construction.'}
        </Note>
      </Swap>
    </Panel>
  );
}

/* ================= 4.2 Trends & Stationarity ================= */

// Deterministic pseudo-noise so every render (and every student) sees the same series.
const noise = (t: number, a = 1) => a * (Math.sin(t * 1.37) * 0.7 + Math.cos(t * 0.71) * 0.5);

export function T42Extra1() {
  const [drift, setDrift] = useState(0.6);
  const [growth, setGrowth] = useState(1.5);
  const N = 40;
  const y = Array.from({ length: N }, (_, t) => 50 + drift * t + noise(t, 3) * (1 + (growth - 1) * (t / (N - 1))));
  const roll = (f: (a: number[]) => number) =>
    Array.from({ length: N - 9 }, (_, i) => f(y.slice(i, i + 10)));
  const rollMean = roll(mean);
  const first = y.slice(0, 20), second = y.slice(20);
  return (
    <Panel tag="4.2 · Stationarity" title="Break the Rules: Drift the Mean, Grow the Spread"
      intro="Stationarity needs constant mean and variance. Push each slider and watch the rolling mean and half-sample stats rebel.">
      <SliderRow label="Drift per period (mean shift)" value={drift} min={0} max={1.5} step={0.1}
        onChange={setDrift} fmt={(v) => f1(v)} />
      <SliderRow label="Spread growth, start → end (×)" value={growth} min={1} max={3} step={0.25}
        onChange={setGrowth} fmt={(v) => `×${f2(v)}`} />
      <Chart aria="Series with rolling mean" n={N} ymin={30} ymax={125} band={{
        upper: rollMean.map((m, i) => m + roll(sd)[i]),
        lower: rollMean.map((m, i) => m - roll(sd)[i]), color: C.amber, offset: 9,
      }} lines={[
        { data: y, color: C.cyan },
        { data: rollMean, color: C.magenta, offset: 9, width: 2.2 },
      ]} />
      <Legend items={[
        { color: C.cyan, label: 'y_t' },
        { color: C.magenta, label: 'rolling mean (10)' },
        { color: C.amber, label: '± rolling sd band' },
      ]} />
      <div style={{ marginTop: 10 }}>
        <Bar label="Mean, first half vs second half" pct={(mean(second) / 125) * 100} color={C.magenta}
          display={`${f1(mean(first))} → ${f1(mean(second))}`} />
        <Bar label="Sd, first half vs second half" pct={(sd(second) / 8) * 100} color={C.amber}
          display={`${f1(sd(first))} → ${f1(sd(second))}`} />
      </div>
      <Note color={drift === 0 && growth === 1 ? C.emerald : C.amber}>
        {drift === 0 && growth === 1
          ? 'Both sliders at rest: flat rolling mean, even band — the picture of (weak) stationarity.'
          : 'Either violation alone breaks weak stationarity: E[y_t] must not depend on t, and neither may Var(y_t).'}
      </Note>
    </Panel>
  );
}

export function T42Extra2() {
  const [shock, setShock] = useState(10);
  const N = 32, at = 14;
  const base = Array.from({ length: N }, (_, t) => 40 + 0.9 * t + noise(t, 1.6));
  const deterministic = base.map((v, t) => v + (t === at ? shock : 0));
  const stochastic = base.map((v, t) => v + (t >= at ? shock : 0));
  return (
    <Panel tag="4.2 · Trend types" title="One Shock, Two Fates: Deterministic vs Stochastic Trend"
      intro="A shock hits at t = 15. Around a deterministic trend it vanishes; in a stochastic trend it is permanent.">
      <SliderRow label="Shock size at t = 15" value={shock} min={0} max={18} step={1} onChange={setShock} fmt={(v) => `+${v}`} />
      <Chart aria="Deterministic versus stochastic trend after a shock" n={N} ymin={32} ymax={95}
        lines={[
          { data: deterministic, color: C.teal },
          { data: stochastic, color: C.magenta },
          { data: base, color: C.muted, dash: '5 4', width: 1.6, opacity: 0.8 },
        ]} />
      <Legend items={[
        { color: C.teal, label: 'deterministic trend + shock (dies out)' },
        { color: C.magenta, label: 'stochastic trend / random walk (persists)' },
        { color: C.muted, label: 'no-shock path' },
      ]} />
      <Note>
        Same shock, opposite memory. Detrending (subtract βt) fixes the teal series; the magenta one needs
        differencing, because every future level inherits the shock: y_t = y_{'t−1'} + ε_t.
      </Note>
    </Panel>
  );
}

export function T42Extra3() {
  const [t, setT] = useState(25);
  const [sigma, setSigma] = useState(1.5);
  const steps = Array.from({ length: 51 }, (_, i) => i);
  const half = steps.map((i) => 1.96 * sigma * Math.sqrt(Math.min(i, t)));
  const variance = t * sigma * sigma;
  return (
    <Panel tag="4.2 · Random walk" title="Why a Random Walk’s Variance Grows: Var(y_t) = tσ²"
      intro="Each step adds independent noise that never leaves. Extend the horizon — the 95% fan widens like √t.">
      <SliderRow label="Horizon t (steps ahead)" value={t} min={1} max={50} step={1} onChange={setT} fmt={(v) => `t = ${v}`} />
      <SliderRow label="Step noise σ" value={sigma} min={0.5} max={3} step={0.25} onChange={setSigma} fmt={(v) => f2(v)} />
      <Chart aria="Random walk uncertainty fan" n={51} ymin={-45} ymax={45} zero
        band={{ upper: half, lower: half.map((v) => -v), color: C.magenta }}
        lines={[{ data: steps.map(() => 0), color: C.cyan, dash: '5 4', width: 1.8 }]} />
      <Legend items={[
        { color: C.cyan, label: 'expected level E[y_t] = y_0' },
        { color: C.magenta, label: '±1.96·σ√t band (95%)' },
      ]} />
      <div style={{ marginTop: 10 }}>
        <Bar label={`Var(y_${t}) = ${t} × ${f2(sigma)}²`} pct={(variance / 450) * 100} color={C.magenta} display={f1(variance)} />
        <Bar label={`Sd(y_${t}) = σ√t`} pct={((sigma * Math.sqrt(t)) / 22) * 100} color={C.amber} display={f2(sigma * Math.sqrt(t))} />
      </div>
      <Note color={C.magenta}>
        Variance depends on t, so a random walk cannot be stationary — uncertainty grows without bound,
        even though each individual step is well-behaved white noise.
      </Note>
    </Panel>
  );
}

export function T42Extra4() {
  const [diffed, setDiffed] = useState(false);
  const N = 36;
  const shocks = Array.from({ length: N }, (_, t) => 1.1 + noise(t, 2.2));
  const level: number[] = [];
  shocks.reduce((acc, e) => { const v = acc + e; level.push(v); return v; }, 50);
  const diff = shocks.slice(1); // Δy_t = ε_t exactly, by construction
  const shown = diffed ? diff : level;
  const first = shown.slice(0, Math.floor(shown.length / 2));
  const second = shown.slice(Math.floor(shown.length / 2));
  return (
    <Panel tag="4.2 · Differencing" title="The Differencing Rescue: Level → Δ"
      intro="A random walk with drift climbs forever. One diff() and it collapses to flat, constant-spread noise.">
      <BtnRow options={[{ v: 0, label: 'Level y_t (non-stationary)' }, { v: 1, label: 'Δy_t = y_t − y_{t−1} (stationary)' }]}
        value={diffed ? 1 : 0} onPick={(v) => setDiffed(v === 1)} />
      <Chart aria="Level versus differenced series" n={N} ymin={diffed ? -5 : 42} ymax={diffed ? 7 : 100}
        zero={diffed} lines={[{ data: shown, color: diffed ? C.emerald : C.magenta, offset: diffed ? 1 : 0 }]} />
      <div style={{ marginTop: 10 }}>
        <Bar label="Mean, first half → second half" pct={diffed ? 55 : (mean(second) / 100) * 100}
          color={diffed ? C.emerald : C.magenta} display={`${f1(mean(first))} → ${f1(mean(second))}`} />
        <Bar label="Sd, first half → second half" pct={(sd(second) / 16) * 100}
          color={C.amber} display={`${f1(sd(first))} → ${f1(sd(second))}`} />
      </div>
      <Swap k={diffed ? 'd' : 'l'}>
        <Note color={diffed ? C.emerald : C.magenta}>
          {diffed
            ? 'Δy_t = ε_t: mean and sd now match across halves. Differencing deleted the unit root — this is what ARMA models want as input.'
            : 'The level’s mean marches upward (halves disagree wildly), so no single μ describes it. Classical models would chase a moving target.'}
        </Note>
      </Swap>
    </Panel>
  );
}

export function T42Extra5() {
  const [step, setStep] = useState(0);
  const rev = Array.from({ length: 24 }, (_, t) => 100 * Math.exp(0.09 * t) * (1 + 0.04 * Math.sin(t * 1.9)));
  const logRev = rev.map((v) => Math.log(v));
  const logRet = logRev.slice(1).map((v, i) => v - logRev[i]);
  const series = [rev, logRev, logRet][step];
  const bounds: Array<[number, number]> = [[0, 850], [4.4, 6.9], [-0.06, 0.24]];
  const half = Math.floor(series.length / 2);
  const sdA = sd(series.slice(0, half)), sdB = sd(series.slice(half));
  return (
    <Panel tag="4.2 · Log transform" title="Variance First: Log, Then Difference"
      intro="Exponential revenue, widening swings. Log tames the spread; differencing then flattens the mean.">
      <BtnRow options={[
        { v: 0, label: 'Raw revenue' },
        { v: 1, label: 'Step 1: ln(y)' },
        { v: 2, label: 'Step 2: Δln(y) ≈ % return' },
      ]} value={step} onPick={setStep} />
      <Chart aria="Log then difference transform" n={24} ymin={bounds[step][0]} ymax={bounds[step][1]}
        zero={step === 2}
        lines={[{ data: series, color: [C.magenta, C.amber, C.emerald][step], offset: step === 2 ? 1 : 0 }]} />
      <div style={{ marginTop: 10 }}>
        <Bar label="Sd, first half → second half" pct={Math.min(100, (sdB / Math.max(sdA, sdB)) * 100)}
          color={step === 2 ? C.emerald : C.amber}
          display={`${step === 0 ? f1(sdA) : f2(sdA)} → ${step === 0 ? f1(sdB) : f2(sdB)}`} />
      </div>
      <Swap k={step}>
        <Note color={[C.magenta, C.amber, C.emerald][step]}>
          {step === 0 && 'Swings grow with the level (heteroscedasticity): second-half sd is ~3× the first. Differencing alone cannot fix that.'}
          {step === 1 && 'ln turns multiplicative growth into a straight line with even spread — variance stabilised, trend still present.'}
          {step === 2 && 'Δln(y_t) = ln(y_t / y_{t−1}) ≈ percentage change. Flat mean, matching sds: stationary, and interpretable as returns.'}
        </Note>
      </Swap>
    </Panel>
  );
}

export function T42Extra6() {
  const [p, setP] = useState(0.58);
  const [alpha, setAlpha] = useState(0.05);
  const reject = p < alpha;
  const W = 560, H = 96, pad = 34;
  // log scale so the interesting region near 0.01–0.10 is readable
  const lx = (v: number) => pad + ((Math.log10(v) + 3) / 3) * (W - 2 * pad);
  return (
    <Panel tag="4.2 · ADF test" title="ADF Decision: Slide the p-Value Across α"
      intro="H₀ says “unit root — non-stationary”. Slide p below α and the verdict flips to stationary.">
      <SliderRow label="ADF p-value" value={p} min={0.001} max={0.999} step={0.001}
        onChange={setP} fmt={(v) => v.toFixed(3)} />
      <BtnRow options={[{ v: 0.01, label: 'α = 0.01' }, { v: 0.05, label: 'α = 0.05' }, { v: 0.1, label: 'α = 0.10' }]}
        value={alpha} onPick={setAlpha} />
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="p-value scale with alpha threshold"
        style={{ width: '100%', display: 'block', background: C.layer, border: `1px solid ${C.border}`, borderRadius: 8 }}>
        <rect x={pad} y={38} width={lx(alpha) - pad} height={16} fill={C.emerald} opacity={0.35} />
        <rect x={lx(alpha)} y={38} width={W - pad - lx(alpha)} height={16} fill={C.magenta} opacity={0.3} />
        <motion.line animate={{ x1: lx(alpha), x2: lx(alpha) }} transition={spring} y1={26} y2={66} stroke={C.amber} strokeWidth={2.5} />
        <motion.g animate={{ x: lx(p) }} transition={spring}>
          <polygon points="0,30 -8,14 8,14" fill={reject ? C.emerald : C.magenta} />
          <line x1={0} y1={30} x2={0} y2={62} stroke={reject ? C.emerald : C.magenta} strokeWidth={2.5} />
        </motion.g>
        {[0.001, 0.01, 0.05, 0.1, 0.5, 1].map((v) => (
          <text key={v} x={lx(v)} y={82} fill={C.muted} fontSize={10} textAnchor="middle" fontFamily={C.mono}>{v}</text>
        ))}
        <text x={pad + 4} y={30} fill={C.emerald} fontSize={11}>reject H₀</text>
        <text x={W - pad - 4} y={30} fill={C.magenta} fontSize={11} textAnchor="end">fail to reject H₀</text>
      </svg>
      <Swap k={`${reject}-${alpha}`}>
        <Note color={reject ? C.emerald : C.magenta}>
          <span style={{ fontFamily: C.mono }}>p = {p.toFixed(3)} {reject ? '<' : '≥'} α = {alpha}</span>
          {reject
            ? ' → reject the unit-root null: evidence the series IS stationary. (Low p = stationary — the ADF twist.)'
            : ' → cannot reject the unit-root null: treat as non-stationary; difference and retest. Failing to reject is not proof H₀ is true.'}
        </Note>
      </Swap>
    </Panel>
  );
}

export function T42Extra7() {
  const [diffed, setDiffed] = useState(false);
  const N = 24;
  // Two unrelated series that merely both trend up (smartwatch vs solar, in spirit).
  const x = Array.from({ length: N }, (_, t) => 20 + 2 * t + 3 * Math.sin(t * 1.7));
  const y = Array.from({ length: N }, (_, t) => 10 + 1.6 * t + 3 * Math.cos(t * 2.3));
  const dx = x.slice(1).map((v, i) => v - x[i]);
  const dy = y.slice(1).map((v, i) => v - y[i]);
  const a = diffed ? dx : x, b = diffed ? dy : y;
  const r = corr(a, b);
  const W = 340, H = 230, pad = 34;
  const loA = diffed ? -2 : 10, hiA = diffed ? 6 : 75;
  const loB = diffed ? -3 : 0, hiB = diffed ? 6 : 55;
  const sx = (v: number) => pad + ((v - loA) / (hiA - loA)) * (W - 2 * pad);
  const sy = (v: number) => H - pad - ((v - loB) / (hiB - loB)) * (H - 2 * pad);
  return (
    <Panel tag="4.2 · Spurious regression" title="The R² Trap: Two Trends, Zero Relationship"
      intro="Independent series, both drifting up. Regress levels and R² soars; difference both and the “relationship” evaporates.">
      <BtnRow options={[{ v: 0, label: 'Regress levels' }, { v: 1, label: 'Regress differences Δ' }]}
        value={diffed ? 1 : 0} onPick={(v) => setDiffed(v === 1)} />
      <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', alignItems: 'flex-start' }}>
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Scatter of the two series"
          style={{ width: 340, maxWidth: '100%', background: C.layer, border: `1px solid ${C.border}`, borderRadius: 8 }}>
          {a.map((v, i) => (
            <motion.circle key={i} animate={{ cx: sx(v), cy: sy(b[i]) }} transition={spring} r={5}
              fill={diffed ? C.teal : C.magenta} opacity={0.35 + (i / a.length) * 0.6} stroke="#fff" strokeWidth={0.7} />
          ))}
          <text x={W / 2} y={H - 6} fill={C.muted} fontSize={10} textAnchor="middle">{diffed ? 'Δx (change)' : 'x level'} →</text>
          <text x={8} y={16} fill={C.muted} fontSize={10}>{diffed ? 'Δy ↑' : 'y level ↑'}</text>
        </svg>
        <div style={{ flex: 1, minWidth: 210 }}>
          <Bar label="Pearson r" pct={((r + 1) / 2) * 100} color={diffed ? C.teal : C.magenta} display={f2(r)} />
          <Bar label="Regression R² = r²" pct={r * r * 100} color={diffed ? C.teal : C.amber} display={f2(r * r)} />
          <Note color={diffed ? C.emerald : C.magenta}>
            {diffed
              ? 'Changes are unrelated (r ≈ −0.08): the levels correlation was shared drift, not signal. Always difference or detrend before correlating.'
              : 'r ≈ 0.97 and R² ≈ 0.93 look like a discovery — but time is the hidden common cause. Darker points are simply later.'}
          </Note>
        </div>
      </div>
    </Panel>
  );
}
