'use client';

/**
 * Topic43to44Visuals — small teaching interactives for Topics 4.3–4.4.
 * Digital Interactive Notes principle: every animation shows cause → effect
 * (lines morph as sliders move, echoes stretch, weights decay, forecast
 * slopes tilt). No decoration, no text walls. These complement the larger
 * MovingAveragesLab / ExponentialSmoothingLab by isolating one idea each.
 */
import React, { useState } from 'react';
import { Tag } from '@carbon/react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  buildPolylinePath, computeCenteredMA, computeEMA, computeHoltLinear,
  computeSES, computeSMA, scaleLinear, seededNoise, stdDev,
} from './timeSeriesMath';

/* ---------- shared helpers (same pattern as Topic35to38Visuals) ---------- */

const C = {
  cyan: 'var(--ds-cyan)', teal: 'var(--ds-teal)', magenta: 'var(--ds-magenta)',
  amber: 'var(--ds-amber)', emerald: 'var(--ds-emerald)',
  text: 'var(--ds-text-primary)', sub: 'var(--ds-text-secondary)', muted: 'var(--ds-text-muted)',
  border: 'var(--ds-border-subtle)', layer: 'var(--cds-layer-01, var(--ds-bg-core))',
  layer2: 'var(--cds-layer-02, var(--ds-bg-surface))', mono: 'var(--ds-font-mono)',
};
const spring = { type: 'spring' as const, stiffness: 160, damping: 22 };
const fmt = (v: number, d = 2) => v.toFixed(d);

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

function SliderRow({ label, value, min, max, step, onChange, fmt: f }: {
  label: string; value: number; min: number; max: number; step: number;
  onChange: (v: number) => void; fmt?: (v: number) => string;
}) {
  return (
    <label style={{ display: 'block', marginBottom: '0.8rem' }}>
      <span style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: 4 }}>
        <span>{label}</span>
        <strong style={{ fontFamily: C.mono, color: C.cyan }}>{f ? f(value) : value}</strong>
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

function Note({ children, color = C.cyan }: { children: React.ReactNode; color?: string }) {
  return (
    <div style={{ background: C.layer, borderLeft: `4px solid ${color}`, borderRadius: 6, padding: '0.7rem 0.9rem', fontSize: '0.85rem', color: C.sub, lineHeight: 1.55, marginTop: '0.8rem' }}>
      {children}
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

/** Vertical bars that spring to new heights — weight shapes you can see. */
function WeightBars({ weights, color, maxW, labels }: {
  weights: number[]; color: string; maxW: number; labels?: string[];
}) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 4, height: 110, padding: '0 2px' }}>
      {weights.map((w, i) => (
        <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3, height: '100%', justifyContent: 'flex-end' }}>
          <span style={{ fontFamily: C.mono, fontSize: '0.65rem', color: C.muted }}>{fmt(w, 2)}</span>
          <motion.div animate={{ height: `${Math.max(2, (w / maxW) * 72)}px` }} transition={spring}
            style={{ width: '100%', maxWidth: 34, background: color, borderRadius: '3px 3px 0 0', opacity: 0.55 + 0.45 * (w / maxW) }} />
          <span style={{ fontSize: '0.65rem', color: C.muted }}>{labels ? labels[i] : `t−${i}`}</span>
        </div>
      ))}
    </div>
  );
}

interface Line { values: (number | null)[]; color: string; dash?: string; width?: number; opacity?: number; dots?: boolean }

/** Small line chart; paths morph (same point count) as parameters change. */
function MiniChart({ lines, n, yMin, yMax, height = 190, vline, overlay, aria }: {
  lines: Line[]; n: number; yMin: number; yMax: number; height?: number;
  vline?: number; overlay?: (xOf: (i: number) => number, yOf: (v: number) => number) => React.ReactNode; aria: string;
}) {
  const W = 640, H = height, padL = 44, padR = 14, padT = 14, padB = 22;
  const xOf = (i: number) => scaleLinear(i, 0, n - 1, padL, W - padR);
  const yOf = (v: number) => scaleLinear(v, yMin, yMax, H - padB, padT);
  const filled = (vals: (number | null)[]) => { // nearest-valid fill keeps path structure fixed for morphing
    const first = vals.find((v) => v !== null) ?? yMin;
    let last = first;
    return vals.map((v) => { if (v !== null) last = v; return last; });
  };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', display: 'block', background: C.layer, border: `1px solid ${C.border}`, borderRadius: 8 }} role="img" aria-label={aria}>
      {[yMin, (yMin + yMax) / 2, yMax].map((g, i) => (
        <g key={i}>
          <line x1={padL} y1={yOf(g)} x2={W - padR} y2={yOf(g)} stroke={C.border} strokeDasharray="3 4" opacity={0.7} />
          <text x={padL - 6} y={yOf(g) + 4} textAnchor="end" fill={C.muted} fontSize={11} fontFamily={C.mono}>{fmt(g, 0)}</text>
        </g>
      ))}
      {vline !== undefined && <line x1={xOf(vline)} y1={padT} x2={xOf(vline)} y2={H - padB} stroke={C.amber} strokeDasharray="4 3" />}
      {overlay && overlay(xOf, yOf)}
      {lines.map((ln, li) => {
        const vals = filled(ln.values);
        const d = buildPolylinePath(vals.map((v, i) => ({ x: xOf(i), y: yOf(v) })));
        return (
          <g key={li}>
            <motion.path initial={false} animate={{ d }} transition={{ duration: 0.4, ease: 'easeOut' }}
              fill="none" stroke={ln.color} strokeWidth={ln.width ?? 2.5} strokeDasharray={ln.dash}
              strokeLinejoin="round" strokeLinecap="round" opacity={ln.opacity ?? 1} />
            {ln.dots && ln.values.map((v, i) => v === null ? null : (
              <motion.circle key={i} initial={false} animate={{ cx: xOf(i), cy: yOf(v) }} transition={spring}
                r={3.2} fill={ln.color} />
            ))}
          </g>
        );
      })}
    </svg>
  );
}

function Legend({ items }: { items: Array<{ color: string; label: string }> }) {
  return (
    <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', fontSize: '0.78rem', color: C.sub, margin: '6px 0 2px' }}>
      {items.map((it) => (
        <span key={it.label} style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
          <span style={{ width: 16, height: 3, background: it.color, borderRadius: 2, display: 'inline-block' }} />{it.label}
        </span>
      ))}
    </div>
  );
}

/* deterministic demo series */
const TREND_NOISY = Array.from({ length: 24 }, (_, i) => 20 + i * 1.3 + seededNoise(i + 3) * 4.5);
const FLAT_NOISY = Array.from({ length: 24 }, (_, i) => 50 + seededNoise(i + 11) * 9);

/* ================= 4.3 Moving Averages ================= */

export function T43Extra1() {
  const [k, setK] = useState(3);
  const sma = computeSMA(TREND_NOISY, k);
  const lag = (k - 1) / 2;
  const diffs = (a: (number | null)[]) => a.slice(1).map((v, i) => (v === null || a[i] === null ? null : v - (a[i] as number)))
    .filter((v): v is number => v !== null);
  const roughRaw = stdDev(diffs(TREND_NOISY), false);
  const roughSma = stdDev(diffs(sma), false);
  return (
    <Panel tag="4.3 · Window size" title="Bigger Window k: Smoother Line, Longer Lag"
      intro="Drag k. The SMA flattens as the window grows — but it also trails the real trend further behind.">
      <SliderRow label="Window size k" value={k} min={1} max={12} step={1} onChange={setK} fmt={(v) => `k = ${v}`} />
      <MiniChart n={24} yMin={12} yMax={58} aria="Raw series and SMA for chosen window"
        lines={[
          { values: TREND_NOISY, color: C.muted, width: 1.6, opacity: 0.75 },
          { values: sma, color: C.cyan, width: 3, dots: true },
        ]} />
      <Legend items={[{ color: C.muted, label: 'raw' }, { color: C.cyan, label: `SMA(${k})` }]} />
      <Bar label="Phase lag = (k−1)/2 periods" pct={(lag / 5.5) * 100} color={C.amber} display={`${fmt(lag, 1)} periods`} />
      <Bar label="Step-to-step jitter left (sd of differences)" pct={(roughSma / roughRaw) * 100} color={C.teal}
        display={`${fmt((roughSma / roughRaw) * 100, 0)}% of raw`} />
      <Note>
        A trailing SMA averages the last k points, so its “centre of mass” sits <strong>(k−1)/2 periods in the past</strong>.
        Smoothness is never free: you pay for it in lag. k = 1 is just the raw series.
      </Note>
    </Panel>
  );
}

export function T43Extra2() {
  const [alpha, setAlpha] = useState(0.3);
  const weights = Array.from({ length: 10 }, (_, lag) => alpha * (1 - alpha) ** lag);
  const captured = weights.reduce((a, w) => a + w, 0);
  const halfLife = Math.log(0.5) / Math.log(1 - alpha);
  return (
    <Panel tag="4.3 · EMA weights" title="EMA Weight Decay: How Fast Does It Forget?"
      intro="Slide α. Each bar is the weight on an older observation: α(1−α)^lag. High α forgets fast.">
      <SliderRow label="Smoothing factor α" value={alpha} min={0.05} max={0.95} step={0.05} onChange={setAlpha} fmt={(v) => fmt(v)} />
      <WeightBars weights={weights} color={C.teal} maxW={0.95} />
      <Bar label="Weight captured by newest 10 points" pct={captured * 100} color={C.cyan} display={`${fmt(captured * 100, 1)}%`} />
      <Bar label="Half-life: periods for a point's weight to halve" pct={Math.min(100, (halfLife / 14) * 100)} color={C.amber}
        display={`${fmt(halfLife, 1)} periods`} />
      <Note>
        EMA never fully forgets — the tail (1−α)<sup>10</sup> = {fmt((1 - alpha) ** 10 * 100, 1)}% of weight still sits beyond
        lag 9. That infinite, decaying memory is what separates EMA from SMA's hard window edge.
      </Note>
    </Panel>
  );
}

const BUMP = Array.from({ length: 25 }, (_, i) => 30 + 26 * Math.exp(-((i - 12) ** 2) / 7) + seededNoise(i + 5) * 1.2);

export function T43Extra3() {
  const [k, setK] = useState(7);
  const trailing = computeSMA(BUMP, k);
  const centered = computeCenteredMA(BUMP, k);
  const argmax = (a: (number | null)[]) => a.reduce<number>((best, v, i) => (v !== null && (a[best] === null || v > (a[best] as number)) ? i : best), 0);
  const peakT = argmax(trailing), peakC = argmax(centered);
  return (
    <Panel tag="4.3 · Alignment" title="Trailing vs Centered: Where Does the Peak Land?"
      intro="The true peak is at t = 12. Watch the trailing average report it late; the centered one stays aligned.">
      <BtnRow options={[3, 5, 7, 9].map((v) => ({ v, label: `k = ${v}` }))} value={k} onPick={setK} />
      <MiniChart n={25} yMin={24} yMax={60} vline={12} aria="Trailing and centered moving averages around a peak"
        lines={[
          { values: BUMP, color: C.muted, width: 1.6, opacity: 0.75 },
          { values: trailing, color: C.amber, width: 3 },
          { values: centered, color: C.emerald, width: 3 },
        ]}
        overlay={(xOf, yOf) => (
          <g>
            <motion.circle initial={false} animate={{ cx: xOf(peakT), cy: yOf(trailing[peakT] as number) }} transition={spring} r={6} fill={C.amber} stroke="#fff" strokeWidth={1.5} />
            <motion.circle initial={false} animate={{ cx: xOf(peakC), cy: yOf(centered[peakC] as number) }} transition={spring} r={6} fill={C.emerald} stroke="#fff" strokeWidth={1.5} />
            <text x={xOf(12) + 5} y={yOf(58)} fill={C.amber} fontSize={11}>true peak t=12</text>
          </g>
        )} />
      <Legend items={[{ color: C.muted, label: 'raw' }, { color: C.amber, label: `trailing peak ≈ t=${peakT}` }, { color: C.emerald, label: `centered peak ≈ t=${peakC}` }]} />
      <Note color={C.amber}>
        Trailing shifts features right by about (k−1)/2 = {fmt((k - 1) / 2, 0)} periods. Centered fixes the alignment by
        peeking at future points — great for decomposition, <strong>leakage</strong> if used for forecasting.
      </Note>
    </Panel>
  );
}

const SPIKE = Array.from({ length: 24 }, (_, i) => (i === 8 ? 110 : 50));

export function T43Extra4() {
  const [k, setK] = useState(4);
  const sma = computeSMA(SPIKE, k);
  const echoH = 60 / k;
  return (
    <Panel tag="4.3 · Ghost spike" title="One Spike, k Periods of Echo"
      intro="A single +60 spike at t = 8. Slide k: the SMA smears it into a plateau that outlives the event.">
      <SliderRow label="Window size k" value={k} min={2} max={10} step={1} onChange={setK} fmt={(v) => `k = ${v}`} />
      <MiniChart n={24} yMin={40} yMax={118} vline={8} aria="Spike and its SMA echo plateau"
        lines={[
          { values: SPIKE, color: C.magenta, width: 2 },
          { values: sma, color: C.cyan, width: 3, dots: true },
        ]}
        overlay={(xOf, yOf) => (
          <motion.rect initial={false}
            animate={{ x: xOf(8), width: xOf(8 + k - 1) - xOf(8), y: yOf(50 + echoH), height: yOf(50) - yOf(50 + echoH) }}
            transition={spring} fill={C.cyan} opacity={0.16} />
        )} />
      <Legend items={[{ color: C.magenta, label: 'raw (spike at t=8)' }, { color: C.cyan, label: `SMA(${k}) echo` }]} />
      <Bar label="Echo height above baseline = 60/k" pct={(echoH / 30) * 100} color={C.cyan} display={`+${fmt(echoH, 1)}`} />
      <Bar label="Echo duration = k periods" pct={(k / 10) * 100} color={C.amber} display={`${k} periods (t=8…${8 + k - 1})`} />
      <Note color={C.magenta}>
        Height × duration is conserved: (+{fmt(echoH, 1)}) × {k} = 60, the original spike. Then the echo vanishes in one
        step when the spike exits the window — the classic false “drop” after a ghost spike.
      </Note>
    </Panel>
  );
}

export function T43Extra5() {
  const [span, setSpan] = useState(9);
  const alpha = 2 / (span + 1);
  const ema = computeEMA(TREND_NOISY, alpha);
  const sma = computeSMA(TREND_NOISY, span);
  const meanLag = (span - 1) / 2; // equals (1-α)/α when α = 2/(span+1)
  return (
    <Panel tag="4.3 · α ↔ span" title="Span and α Are the Same Dial, Labelled Twice"
      intro="Slide the span. α follows α = 2/(span+1), and the EMA tracks the SMA of that span.">
      <SliderRow label="Span (pandas ewm span=)" value={span} min={2} max={24} step={1} onChange={setSpan} fmt={(v) => `span = ${v}`} />
      <MiniChart n={24} yMin={12} yMax={58} aria="EMA and SMA with matched span"
        lines={[
          { values: TREND_NOISY, color: C.muted, width: 1.6, opacity: 0.7 },
          { values: sma, color: C.amber, width: 2.6 },
          { values: ema, color: C.teal, width: 2.6 },
        ]} />
      <Legend items={[{ color: C.muted, label: 'raw' }, { color: C.amber, label: `SMA(${span})` }, { color: C.teal, label: `EMA α=${fmt(alpha, 3)}` }]} />
      <Bar label="α = 2/(span+1)" pct={alpha * 100} color={C.teal} display={fmt(alpha, 3)} />
      <Bar label="Mean lag — identical for both" pct={(meanLag / 11.5) * 100} color={C.amber}
        display={`(span−1)/2 = (1−α)/α = ${fmt(meanLag, 1)}`} />
      <Note>
        The mapping is chosen so both smoothers have the <strong>same average lag</strong>. In pandas,
        <span style={{ fontFamily: C.mono }}> ewm(span={span})</span> and
        <span style={{ fontFamily: C.mono }}> ewm(alpha={fmt(alpha, 3)})</span> are the same call.
      </Note>
    </Panel>
  );
}

export function T43Extra6() {
  const [k, setK] = useState(4);
  const sma = computeSMA(FLAT_NOISY, k);
  const sigma = 10;
  return (
    <Panel tag="4.3 · Noise" title="Averaging Shrinks Noise by √k, Not k"
      intro="Flat signal, noisy readings (σ = 10). Slide k and watch the smoothed band narrow — with diminishing returns.">
      <SliderRow label="Window size k" value={k} min={1} max={16} step={1} onChange={setK} fmt={(v) => `k = ${v}`} />
      <MiniChart n={24} yMin={28} yMax={72} aria="Noisy flat series and its SMA"
        lines={[
          { values: FLAT_NOISY, color: C.muted, width: 1.6, opacity: 0.75 },
          { values: sma, color: C.cyan, width: 3, dots: true },
        ]}
        overlay={(xOf, yOf) => (
          <motion.rect initial={false}
            animate={{ y: yOf(50 + sigma / Math.sqrt(k)), height: yOf(50 - sigma / Math.sqrt(k)) - yOf(50 + sigma / Math.sqrt(k)) }}
            transition={spring} x={xOf(0)} width={xOf(23) - xOf(0)} fill={C.cyan} opacity={0.13} />
        )} />
      <Legend items={[{ color: C.muted, label: 'raw (σ=10)' }, { color: C.cyan, label: `SMA(${k}) ± σ/√k band` }]} />
      <Bar label="Noise sd after averaging: σ/√k" pct={(sigma / Math.sqrt(k) / sigma) * 100} color={C.cyan}
        display={fmt(sigma / Math.sqrt(k), 1)} />
      <Bar label="Noise variance after averaging: σ²/k" pct={(100 / k / 100) * 100} color={C.teal} display={fmt(100 / k, 1)} />
      <Note>
        Quadrupling k only halves the noise. And σ/√k assumes <strong>independent</strong> noise — correlated wiggles
        (real trends, weekly cycles) shrink far less, which is why big windows can hide real signal.
      </Note>
    </Panel>
  );
}

export function T43Extra7() {
  const [k, setK] = useState(5);
  const [mode, setMode] = useState<'trailing' | 'centered'>('trailing');
  const n = 16;
  const vals = Array.from({ length: n }, (_, i) => 40 + i * 2 + seededNoise(i + 21) * 5);
  const out = mode === 'trailing' ? computeSMA(vals, k) : computeCenteredMA(vals, k);
  const valid = out.filter((v) => v !== null).length;
  return (
    <Panel tag="4.3 · Edges" title="Edge Effects: Where the Average Is NaN"
      intro="Pick k and alignment. Grey cells have no full window — pandas returns NaN there by default.">
      <BtnRow options={[{ v: 'trailing' as const, label: 'Trailing (rolling)' }, { v: 'centered' as const, label: 'Centered (center=True)' }]}
        value={mode} onPick={setMode} />
      <SliderRow label="Window size k" value={k} min={3} max={11} step={1} onChange={setK} fmt={(v) => `k = ${v}`} />
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${n}, 1fr)`, gap: 4 }}>
        {out.map((v, i) => (
          <motion.div key={i} animate={{ background: v === null ? 'rgba(255,90,90,0.18)' : 'rgba(0,200,255,0.16)', scale: v === null ? 0.94 : 1 }}
            transition={spring}
            style={{ border: `1px solid ${v === null ? C.magenta : C.cyan}`, borderRadius: 5, padding: '7px 0', textAlign: 'center',
              fontFamily: C.mono, fontSize: '0.68rem', color: v === null ? C.magenta : C.text }}>
            {v === null ? 'NaN' : fmt(v, 0)}
          </motion.div>
        ))}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: C.muted, marginTop: 4 }}>
        <span>t = 0</span><span>t = {n - 1}</span>
      </div>
      <Swap k={`${mode}-${k}`}>
        <Note color={C.magenta}>
          {mode === 'trailing'
            ? <>Trailing loses the first <strong>k−1 = {k - 1}</strong> points; {valid} of {n} survive. The newest point is always available — what forecasting needs.</>
            : <>Centered loses <strong>{Math.floor(k / 2)} at each end</strong>; {valid} of {n} survive. The most recent points — usually the ones you care about — are exactly the missing ones.</>}
          {' '}Lowering <span style={{ fontFamily: C.mono }}>min_periods</span> fills edges with partial windows, but those averages are noisier and biased.
        </Note>
      </Swap>
    </Panel>
  );
}

/* ================= 4.4 Exponential Smoothing ================= */

const LEVEL_SHIFT = Array.from({ length: 24 }, (_, i) => (i < 12 ? 100 : 130) + seededNoise(i + 31) * 3);

export function T44Extra1() {
  const [alpha, setAlpha] = useState(0.3);
  const ses = computeSES(LEVEL_SHIFT, alpha, 1);
  const t90 = Math.log(0.1) / Math.log(1 - alpha);
  return (
    <Panel tag="4.4 · α dial" title="α After a Level Shift: Reactive vs Smooth"
      intro="Demand jumps 100 → 130 at t = 12. Slide α: high α chases instantly, low α glides — and lags.">
      <SliderRow label="Smoothing factor α" value={alpha} min={0.05} max={0.95} step={0.05} onChange={setAlpha} fmt={(v) => fmt(v)} />
      <MiniChart n={24} yMin={88} yMax={142} vline={12} aria="SES level tracking a level shift"
        lines={[
          { values: LEVEL_SHIFT, color: C.muted, width: 1.8, opacity: 0.8, dots: true },
          { values: ses.levels, color: C.cyan, width: 3 },
        ]} />
      <Legend items={[{ color: C.muted, label: 'actual' }, { color: C.cyan, label: 'SES level ℓt' }]} />
      <Bar label="Periods to close 90% of the gap: ln(0.1)/ln(1−α)" pct={Math.min(100, (t90 / 45) * 100)} color={C.amber}
        display={`${fmt(t90, 1)} periods`} />
      <Bar label="One-step RMSE over the series" pct={Math.min(100, (ses.rmse / 16) * 100)} color={C.magenta} display={fmt(ses.rmse, 1)} />
      <Note>
        The remaining gap shrinks by (1−α) each period. But α near 1 also chases pure noise — the RMSE bar shows
        why the best α is usually in the middle, not at an extreme.
      </Note>
    </Panel>
  );
}

export function T44Extra2() {
  const [alpha, setAlpha] = useState(0.4);
  const [actual, setActual] = useState(124);
  const forecast = 100;
  const error = actual - forecast;
  const correction = alpha * error;
  const next = forecast + correction;
  const xOf = (v: number) => scaleLinear(v, 70, 150, 60, 600);
  return (
    <Panel tag="4.4 · Error correction" title="One Update: Forecast + α × Error"
      intro="Forecast was 100. Set the actual and α — the new forecast moves exactly α of the way to the miss.">
      <BtnRow options={[82, 94, 100, 112, 124, 140].map((v) => ({ v, label: `actual = ${v}` }))} value={actual} onPick={setActual} />
      <SliderRow label="Smoothing factor α" value={alpha} min={0.05} max={0.95} step={0.05} onChange={setAlpha} fmt={(v) => fmt(v)} />
      <svg viewBox="0 0 640 150" style={{ width: '100%', display: 'block', background: C.layer, border: `1px solid ${C.border}`, borderRadius: 8 }}
        role="img" aria-label="Number line showing forecast, actual and corrected forecast">
        <line x1={60} y1={82} x2={600} y2={82} stroke={C.border} strokeWidth={2} />
        {[80, 100, 120, 140].map((g) => (
          <g key={g}><line x1={xOf(g)} y1={76} x2={xOf(g)} y2={88} stroke={C.muted} />
            <text x={xOf(g)} y={106} textAnchor="middle" fill={C.muted} fontSize={11} fontFamily={C.mono}>{g}</text></g>
        ))}
        <motion.line initial={false} animate={{ x1: xOf(forecast), x2: xOf(actual) }} transition={spring}
          y1={52} y2={52} stroke={C.magenta} strokeWidth={3} strokeDasharray="5 4" />
        <motion.line initial={false} animate={{ x1: xOf(forecast), x2: xOf(next) }} transition={spring}
          y1={82} y2={82} stroke={C.emerald} strokeWidth={6} strokeLinecap="round" />
        <circle cx={xOf(forecast)} cy={82} r={7} fill={C.cyan} stroke="#fff" strokeWidth={1.5} />
        <text x={xOf(forecast)} y={128} textAnchor="middle" fill={C.cyan} fontSize={12}>forecast 100</text>
        <motion.circle initial={false} animate={{ cx: xOf(actual) }} transition={spring} cy={52} r={7} fill={C.magenta} stroke="#fff" strokeWidth={1.5} />
        <motion.text initial={false} animate={{ x: xOf(actual) }} transition={spring} y={34} textAnchor="middle" fill={C.magenta} fontSize={12}>
          actual {actual} (error {error > 0 ? '+' : ''}{error})
        </motion.text>
        <motion.circle initial={false} animate={{ cx: xOf(next) }} transition={spring} cy={82} r={7} fill={C.emerald} stroke="#fff" strokeWidth={1.5} />
        <motion.text initial={false} animate={{ x: xOf(next) }} transition={spring} y={128} textAnchor="middle" fill={C.emerald} fontSize={12}>
          next {fmt(next, 1)}
        </motion.text>
      </svg>
      <Note color={C.emerald}>
        <span style={{ fontFamily: C.mono }}>F′ = 100 + {fmt(alpha)} × ({error > 0 ? '+' : ''}{error}) = {fmt(next, 1)}</span>.
        SES, Holt and Holt-Winters are all this same move — each state (level, trend, season) corrects by its own
        smoothing factor times the error.
      </Note>
    </Panel>
  );
}

const TRENDING = Array.from({ length: 18 }, (_, i) => 40 + i * 3 + seededNoise(i + 41) * 2.5);

export function T44Extra3() {
  const [horizon, setHorizon] = useState(6);
  const ses = computeSES(TRENDING, 0.5, horizon);
  const holt = computeHoltLinear(TRENDING, 0.5, 0.3, horizon);
  const level = ses.levels[ses.levels.length - 1];
  const futureTruth = Array.from({ length: horizon }, (_, h) => 40 + (18 + h) * 3);
  const pad = (a: number[], tail: (number | null)[]) => [...a, ...tail];
  const n = 18 + horizon;
  const sesLine = pad(ses.levels.slice(0, 17).concat(level), ses.forecasts);
  const holtLine = pad(holt.fitted.slice(0, 17).concat(holt.levels[17]), holt.forecasts);
  const truthLine: (number | null)[] = [...TRENDING, ...futureTruth];
  return (
    <Panel tag="4.4 · SES horizon" title="SES Forecasts a Flat Line, Forever"
      intro="The series trends up 3 per period. Extend the horizon: SES repeats its last level; the gap compounds.">
      <SliderRow label="Forecast horizon h" value={horizon} min={1} max={12} step={1} onChange={setHorizon} fmt={(v) => `h = ${v}`} />
      <MiniChart n={n} yMin={32} yMax={140} vline={17} aria="Flat SES forecast versus trending truth and Holt"
        lines={[
          { values: truthLine, color: C.muted, width: 1.8, opacity: 0.8, dots: true },
          { values: sesLine, color: C.magenta, width: 3, dash: '7 4' },
          { values: holtLine, color: C.emerald, width: 2.6, dash: '7 4' },
        ]} />
      <Legend items={[{ color: C.muted, label: 'actual / true continuation' }, { color: C.magenta, label: `SES: ${fmt(level, 1)} at every h` }, { color: C.emerald, label: 'Holt (adds trend)' }]} />
      <Bar label={`SES miss at h = ${horizon} (≈ slope × h)`} pct={Math.min(100, ((futureTruth[horizon - 1] - level) / 45) * 100)}
        color={C.magenta} display={fmt(futureTruth[horizon - 1] - level, 1)} />
      <Note color={C.magenta}>
        SES has no trend state, so ŷ<sub>t+h</sub> = ℓ<sub>t</sub> for every h. On trending data the bias grows
        linearly with horizon — that missing slope is exactly what Holt's trend term adds.
      </Note>
    </Panel>
  );
}

const SLOPE_CHANGE = Array.from({ length: 24 }, (_, i) =>
  50 + (i < 12 ? i * 1.5 : 18 + (i - 12) * 5) + seededNoise(i + 51) * 1.6);

export function T44Extra4() {
  const [beta, setBeta] = useState(0.15);
  const holt = computeHoltLinear(SLOPE_CHANGE, 0.5, beta, 6);
  const slope = holt.trends[holt.trends.length - 1];
  const line = [...holt.fitted.slice(0, 23), holt.levels[23], ...holt.forecasts];
  return (
    <Panel tag="4.4 · Holt β" title="β Controls How Fast the Slope Itself Learns"
      intro="Growth steepens at t = 12 (1.5 → 5 per period). Slide β: low β keeps forecasting the old slope.">
      <SliderRow label="Trend smoothing β (α fixed at 0.5)" value={beta} min={0.02} max={0.98} step={0.02} onChange={setBeta} fmt={(v) => fmt(v)} />
      <MiniChart n={30} yMin={40} yMax={150} vline={23} aria="Holt fitted values and forecast slope for chosen beta"
        lines={[
          { values: [...SLOPE_CHANGE, null, null, null, null, null, null], color: C.muted, width: 1.8, opacity: 0.8, dots: true },
          { values: line, color: C.cyan, width: 3 },
        ]} />
      <Legend items={[{ color: C.muted, label: 'actual' }, { color: C.cyan, label: 'Holt fitted + forecast' }]} />
      <Bar label="Estimated trend b (true new slope = 5)" pct={Math.min(100, (slope / 6) * 100)} color={C.cyan}
        display={`${fmt(slope, 2)} / period`} />
      <Bar label="One-step RMSE" pct={Math.min(100, (holt.rmse / 8) * 100)} color={C.magenta} display={fmt(holt.rmse, 2)} />
      <Note>
        β near 0 freezes the slope near its early estimate, so forecasts undershoot after the kink. β near 1
        re-estimates the slope from the latest jump — responsive, but one noisy step tilts the whole forecast.
      </Note>
    </Panel>
  );
}

/* Additive Holt-Winters, period m = 4, α and β fixed so γ is the only dial. */
function holtWinters(values: number[], alpha: number, beta: number, gamma: number, m: number, horizon: number) {
  const firstMean = values.slice(0, m).reduce((a, v) => a + v, 0) / m;
  const secondMean = values.slice(m, 2 * m).reduce((a, v) => a + v, 0) / m;
  let level = firstMean;
  let trend = (secondMean - firstMean) / m;
  const seasonal = values.slice(0, m).map((v) => v - firstMean);
  const fitted: number[] = [];
  for (let i = 0; i < values.length; i++) {
    const s = seasonal[i % m];
    fitted.push(level + trend + s);
    const prevLevel = level;
    level = alpha * (values[i] - s) + (1 - alpha) * (level + trend);
    trend = beta * (level - prevLevel) + (1 - beta) * trend;
    seasonal[i % m] = gamma * (values[i] - level) + (1 - gamma) * s;
  }
  const forecasts = Array.from({ length: horizon }, (_, h) =>
    level + (h + 1) * trend + seasonal[(values.length + h) % m]);
  return { fitted, forecasts, seasonal };
}

const SEASONAL_TRUE = [-16, 4, 20, -8];
const SEASONAL_SERIES = Array.from({ length: 20 }, (_, i) =>
  100 + i * 1.2 + SEASONAL_TRUE[i % 4] + seededNoise(i + 61) * 2.5);

export function T44Extra5() {
  const [gamma, setGamma] = useState(0.3);
  const hw = holtWinters(SEASONAL_SERIES, 0.4, 0.1, gamma, 4, 8);
  const amplitude = Math.max(...hw.seasonal) - Math.min(...hw.seasonal);
  const line = [...hw.fitted, ...hw.forecasts];
  return (
    <Panel tag="4.4 · Holt-Winters γ" title="γ Updates the Seasonal Indices"
      intro="Quarterly pattern repeats every 4 periods. Slide γ: it decides how much each new quarter rewrites its index.">
      <SliderRow label="Seasonal smoothing γ (α = 0.4, β = 0.1)" value={gamma} min={0} max={1} step={0.05} onChange={setGamma} fmt={(v) => fmt(v)} />
      <MiniChart n={28} yMin={72} yMax={152} vline={19} aria="Holt-Winters fitted values and seasonal forecast"
        lines={[
          { values: [...SEASONAL_SERIES, null, null, null, null, null, null, null, null], color: C.muted, width: 1.8, opacity: 0.8, dots: true },
          { values: line, color: C.teal, width: 3 },
        ]} />
      <Legend items={[{ color: C.muted, label: 'actual' }, { color: C.teal, label: 'Holt-Winters fitted + forecast' }]} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, marginTop: 8 }}>
        {hw.seasonal.map((s, i) => (
          <div key={i} style={{ background: C.layer, border: `1px solid ${C.border}`, borderRadius: 8, padding: '0.6rem', textAlign: 'center' }}>
            <div style={{ fontSize: '0.72rem', color: C.muted }}>Q{i + 1} index (true {SEASONAL_TRUE[i] > 0 ? '+' : ''}{SEASONAL_TRUE[i]})</div>
            <motion.div animate={{ scale: [1.12, 1] }} transition={{ duration: 0.3 }} key={fmt(s, 1)}
              style={{ fontFamily: C.mono, fontWeight: 700, color: s >= 0 ? C.emerald : C.magenta, fontSize: '1rem' }}>
              {s > 0 ? '+' : ''}{fmt(s, 1)}
            </motion.div>
          </div>
        ))}
      </div>
      <Bar label="Seasonal amplitude (max − min index; true = 36)" pct={(amplitude / 42) * 100} color={C.teal} display={fmt(amplitude, 1)} />
      <Note>
        γ = 0 freezes the initial indices forever; γ = 1 replaces each index with the latest quarter's deviation,
        noise included. The forecast repeats the learned pattern on top of level + trend.
      </Note>
    </Panel>
  );
}

function sesWithInit(values: number[], alpha: number, init: number): number[] {
  const levels = [init];
  for (let i = 1; i < values.length; i++) levels.push(alpha * values[i] + (1 - alpha) * levels[i - 1]);
  return levels;
}

export function T44Extra6() {
  const [alpha, setAlpha] = useState(0.25);
  const good = sesWithInit(FLAT_NOISY, alpha, FLAT_NOISY[0]);
  const bad = sesWithInit(FLAT_NOISY, alpha, FLAT_NOISY[0] + 30);
  const gapAt = (t: number) => 30 * (1 - alpha) ** t;
  return (
    <Panel tag="4.4 · Initialisation" title="A Bad Starting Level Decays as (1−α)^t"
      intro="Two SES runs, same α — one starts 30 too high. Slide α and watch how long the bad start haunts forecasts.">
      <SliderRow label="Smoothing factor α" value={alpha} min={0.05} max={0.9} step={0.05} onChange={setAlpha} fmt={(v) => fmt(v)} />
      <MiniChart n={24} yMin={30} yMax={92} aria="SES levels from good and bad initialisation"
        lines={[
          { values: FLAT_NOISY, color: C.muted, width: 1.6, opacity: 0.7 },
          { values: good, color: C.emerald, width: 2.8 },
          { values: bad, color: C.magenta, width: 2.8 },
        ]} />
      <Legend items={[{ color: C.muted, label: 'actual' }, { color: C.emerald, label: 'ℓ₀ = first value' }, { color: C.magenta, label: 'ℓ₀ = first value + 30' }]} />
      <Bar label="Gap remaining after 5 periods: 30(1−α)⁵" pct={(gapAt(5) / 30) * 100} color={C.magenta} display={fmt(gapAt(5), 1)} />
      <Bar label="Gap remaining after 10 periods: 30(1−α)¹⁰" pct={(gapAt(10) / 30) * 100} color={C.amber} display={fmt(gapAt(10), 1)} />
      <Note color={C.amber}>
        Small α means a long memory — including memory of a bad ℓ₀. That is why libraries optimise the initial
        states instead of blindly taking the first observation, especially on short series.
      </Note>
    </Panel>
  );
}

export function T44Extra7() {
  const [alpha, setAlpha] = useState(0.3);
  const span = Math.max(2, Math.round(2 / alpha - 1));
  const sesW = Array.from({ length: 10 }, (_, lag) => alpha * (1 - alpha) ** lag);
  const smaW = Array.from({ length: 10 }, (_, lag) => (lag < span ? 1 / span : 0));
  const maxW = Math.max(alpha, 1 / span);
  return (
    <Panel tag="4.4 · SES vs SMA" title="Same Mean Lag, Different Weight Shapes"
      intro="Slide α; the SMA span is matched to it. SES fades smoothly, SMA weights equally — then drops to zero.">
      <SliderRow label="SES α (SMA span matched via span = 2/α − 1)" value={alpha} min={0.1} max={0.9} step={0.05}
        onChange={setAlpha} fmt={(v) => `α = ${fmt(v)}, span = ${Math.max(2, Math.round(2 / v - 1))}`} />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
        <div>
          <div style={{ fontSize: '0.8rem', fontWeight: 600, color: C.teal, marginBottom: 4 }}>SES weights α(1−α)^lag</div>
          <WeightBars weights={sesW} color={C.teal} maxW={maxW} />
        </div>
        <div>
          <div style={{ fontSize: '0.8rem', fontWeight: 600, color: C.amber, marginBottom: 4 }}>SMA({span}) weights 1/{span}</div>
          <WeightBars weights={smaW} color={C.amber} maxW={maxW} />
        </div>
      </div>
      <Bar label="SES weight beyond lag 9 (the tail SMA doesn't have)" pct={(1 - alpha) ** 10 * 100} color={C.teal}
        display={`${fmt((1 - alpha) ** 10 * 100, 1)}%`} />
      <Note>
        Both put their centre of mass at lag (1−α)/α ≈ {fmt((1 - alpha) / alpha, 1)}. The difference is the shape:
        SMA's cliff is why old spikes vanish suddenly; SES's tail fades without a jump.
      </Note>
    </Panel>
  );
}
