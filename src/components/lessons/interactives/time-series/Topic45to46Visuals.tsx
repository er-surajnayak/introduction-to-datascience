'use client';

/**
 * Topic45to46Visuals — small teaching interactives for Topics 4.5–4.6.
 * Design principle (Digital Interactive Notes): every animation shows
 * cause → effect — waves re-space as the period changes, stems decay,
 * cut off, or accumulate as parameters move. No decoration.
 * Complements (does not duplicate) SeasonalityDecompositionLab,
 * SeasonalAdjustmentDemo, AutocorrelationLab and ArMaSignatureMatcher.
 */
import React, { useMemo, useState } from 'react';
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
const fmt = (v: number, d = 2) => v.toFixed(d);
const signed = (v: number, d = 2) => `${v > 0 ? '+' : ''}${v.toFixed(d)}`;

/** Deterministic RNG so every render (and every student) sees the same data. */
function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}
function normals(seed: number, n: number): number[] {
  const r = rng(seed);
  const out: number[] = [];
  while (out.length < n) {
    const u = Math.max(r(), 1e-9), v = r();
    const mag = Math.sqrt(-2 * Math.log(u));
    out.push(mag * Math.cos(2 * Math.PI * v));
    if (out.length < n) out.push(mag * Math.sin(2 * Math.PI * v));
  }
  return out;
}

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

/* ---------- chart helpers ---------- */

const chartStyle: React.CSSProperties = {
  width: '100%', display: 'block', background: C.layer,
  border: `1px solid ${C.border}`, borderRadius: 8,
};

interface SeriesSpec { pts: number[]; color: string; width?: number; opacity?: number; dash?: string }

/** Multi-series line plot; paths morph (same point count) when data changes. */
function LinePlot({ series, yMin, yMax, markers, zeroLine, aria }: {
  series: SeriesSpec[]; yMin: number; yMax: number;
  markers?: Array<{ i: number; n: number; v: number; color: string }>;
  zeroLine?: boolean; aria: string;
}) {
  const W = 560, H = 210, pad = 14;
  const n = Math.max(...series.map((s) => s.pts.length));
  const px = (i: number, len: number) => pad + (i / Math.max(1, len - 1)) * (W - 2 * pad);
  const py = (v: number) => H - pad - ((v - yMin) / (yMax - yMin)) * (H - 2 * pad);
  const d = (pts: number[]) => pts.map((v, i) => `${i === 0 ? 'M' : 'L'}${px(i, pts.length).toFixed(1)},${py(v).toFixed(1)}`).join(' ');
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={chartStyle} role="img" aria-label={aria}>
      {zeroLine && yMin < 0 && yMax > 0 && (
        <line x1={pad} y1={py(0)} x2={W - pad} y2={py(0)} stroke={C.border} strokeDasharray="4 3" />
      )}
      {series.map((s, i) => (
        <motion.path key={i} initial={false} animate={{ d: d(s.pts), opacity: s.opacity ?? 1 }}
          transition={spring} fill="none" stroke={s.color} strokeWidth={s.width ?? 2.5}
          strokeDasharray={s.dash} strokeLinejoin="round" strokeLinecap="round" />
      ))}
      {(markers ?? []).map((m, i) => (
        <motion.circle key={i} initial={false} r={6} fill={m.color} stroke="#fff" strokeWidth={1.5}
          animate={{ cx: px(m.i, m.n), cy: py(m.v) }} transition={spring} />
      ))}
      <text x={pad} y={14} fill={C.muted} fontSize={11} fontFamily={C.mono}>{fmt(yMax, 0)}</text>
      <text x={pad} y={H - 4} fill={C.muted} fontSize={11} fontFamily={C.mono}>{fmt(yMin, 0)}</text>
      <text x={W - pad} y={H - 4} fill={C.muted} fontSize={11} textAnchor="end">t = 0 … {n - 1}</text>
    </svg>
  );
}

/** Correlogram stems from a zero line; heights spring as values change. */
function StemPlot({ values, band, cutoffAfter, color = C.cyan, aria, labels }: {
  values: number[]; band?: number; cutoffAfter?: number; color?: string; aria: string;
  labels?: string[];
}) {
  const W = 560, H = 220, pad = 26;
  const mid = H / 2, scale = H / 2 - 30;
  const stepX = (W - 2 * pad) / values.length;
  const cx = (i: number) => pad + stepX * (i + 0.5);
  const y = (v: number) => mid - Math.max(-1.05, Math.min(1.05, v)) * scale;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={chartStyle} role="img" aria-label={aria}>
      {band !== undefined && (
        <motion.rect initial={false} x={pad} width={W - 2 * pad} fill={C.cyan} opacity={0.1}
          animate={{ y: y(band), height: Math.max(2, y(-band) - y(band)) }} transition={spring} />
      )}
      {band !== undefined && (
        <>
          <motion.line initial={false} x1={pad} x2={W - pad} stroke={C.cyan} strokeDasharray="5 4" opacity={0.7}
            animate={{ y1: y(band), y2: y(band) }} transition={spring} />
          <motion.line initial={false} x1={pad} x2={W - pad} stroke={C.cyan} strokeDasharray="5 4" opacity={0.7}
            animate={{ y1: y(-band), y2: y(-band) }} transition={spring} />
        </>
      )}
      <line x1={pad} y1={mid} x2={W - pad} y2={mid} stroke={C.border} />
      <text x={4} y={y(1) + 4} fill={C.muted} fontSize={11} fontFamily={C.mono}>+1</text>
      <text x={4} y={y(-1) + 4} fill={C.muted} fontSize={11} fontFamily={C.mono}>−1</text>
      {values.map((v, i) => {
        const beyond = cutoffAfter !== undefined && i + 1 > cutoffAfter;
        const col = beyond ? C.muted : v < 0 ? C.magenta : color;
        return (
          <g key={i}>
            <motion.line initial={false} x1={cx(i)} x2={cx(i)} stroke={col} strokeWidth={5}
              strokeLinecap="round" opacity={beyond ? 0.45 : 0.9}
              animate={{ y1: mid, y2: y(v) }} transition={spring} />
            <motion.circle initial={false} r={4.5} fill={col} opacity={beyond ? 0.45 : 1}
              animate={{ cx: cx(i), cy: y(v) }} transition={spring} />
            <text x={cx(i)} y={H - 6} fill={C.muted} fontSize={11} textAnchor="middle" fontFamily={C.mono}>
              {labels ? labels[i] : i + 1}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/* ================= 4.5 Seasonality & Cycle Analysis ================= */

export function T45Extra1() {
  const [m, setM] = useState(12);
  const N = 48;
  const y = Array.from({ length: N }, (_, t) => 50 + 0.35 * t + 14 * Math.sin((2 * Math.PI * t) / m));
  const peaks = Array.from({ length: N }, (_, t) => t).filter((t) => t % m === Math.round(m / 4));
  const names: Record<number, string> = { 4: 'quarterly data', 7: 'daily data (weekly rhythm)', 12: 'monthly data (annual rhythm)' };
  return (
    <Panel tag="4.5 · Period m" title="Pick the Period: The Pattern Repeats Every m Steps"
      intro="Switch the seasonal period m. Peaks re-space themselves — seasonality means the same shape returns every m observations.">
      <BtnRow options={[{ v: 4, label: 'm = 4 (quarterly)' }, { v: 7, label: 'm = 7 (daily)' }, { v: 12, label: 'm = 12 (monthly)' }]}
        value={m} onPick={setM} />
      <LinePlot aria="Seasonal wave with selectable period" yMin={28} yMax={88}
        series={[{ pts: y, color: C.cyan }]}
        markers={peaks.map((t) => ({ i: t, n: N, v: y[t], color: C.amber }))} />
      <Swap k={m}>
        <Note>
          <span style={{ fontFamily: C.mono }}>m = {m}</span> fits {names[m]}: in 48 points the wave repeats{' '}
          <strong>{fmt(48 / m, m === 7 ? 1 : 0)} times</strong>, peaks exactly {m} steps apart.
          Pass the wrong <span style={{ fontFamily: C.mono }}>period</span> to decomposition and this rhythm smears into the residuals.
        </Note>
      </Swap>
    </Panel>
  );
}

export function T45Extra2() {
  const [mult, setMult] = useState(false);
  const [peak, setPeak] = useState(12); // raw Q3 index the student drags
  // Raw quarterly indices; Q3 is dragged, then ALL slots are re-centred so the
  // constraint (additive sum 0 / multiplicative mean 1) holds again.
  const base = mult ? [0.84, 1.06, 1.24, 0.86] : [-8, 3, 12, -7];
  const raw = base.map((v, i) => (i === 2 ? (mult ? 1 + peak / 50 : peak) : v));
  const target = mult ? 1 : 0;
  const shift = raw.reduce((a, b) => a + b, 0) / 4 - target;
  const idx = raw.map((v) => v - shift);
  const sum = idx.reduce((a, b) => a + b, 0);
  const W = 560, H = 200, mid = mult ? H - 40 : H / 2;
  const scale = mult ? 320 : 6;
  const bw = 70, gap = (W - 4 * bw) / 5;
  const yOf = (v: number) => mid - (mult ? v - 1 : v) * scale;
  return (
    <Panel tag="4.5 · Seasonal indices" title="Drag One Index — Normalisation Pushes the Others Back"
      intro="Raise the Q3 index. The other quarters slide the opposite way so the seasonal indices stay correctly normalised.">
      <BtnRow options={[{ v: 0, label: 'Additive (sum = 0)' }, { v: 1, label: 'Multiplicative (mean = 1)' }]}
        value={mult ? 1 : 0} onPick={(v) => setMult(v === 1)} />
      <SliderRow label="Raw Q3 seasonal index (before normalising)" value={peak} min={-5} max={25} step={1}
        onChange={setPeak} fmt={(v) => (mult ? fmt(1 + v / 50) : signed(v, 0))} />
      <svg viewBox={`0 0 ${W} ${H}`} style={chartStyle} role="img" aria-label="Seasonal index bars">
        <line x1={10} y1={mid} x2={W - 10} y2={mid} stroke={C.border} />
        <text x={12} y={mid - 6} fill={C.muted} fontSize={11} fontFamily={C.mono}>{mult ? '1.00 (neutral)' : '0 (neutral)'}</text>
        {idx.map((v, i) => {
          const top = Math.min(mid, yOf(v)), h = Math.max(2, Math.abs(yOf(v) - mid));
          return (
            <g key={i}>
              <motion.rect initial={false} x={gap + i * (bw + gap)} width={bw} rx={4}
                fill={i === 2 ? C.amber : (mult ? v >= 1 : v >= 0) ? C.teal : C.magenta}
                animate={{ y: top, height: h }} transition={spring} />
              <text x={gap + i * (bw + gap) + bw / 2} y={H - 8} fill={C.muted} fontSize={12} textAnchor="middle">Q{i + 1}</text>
              <text x={gap + i * (bw + gap) + bw / 2} y={(mult ? v >= 1 : v >= 0) ? top - 6 : top + h + 16}
                fill={C.text} fontSize={12} textAnchor="middle" fontFamily={C.mono}>
                {mult ? fmt(v) : signed(v, 1)}
              </text>
            </g>
          );
        })}
      </svg>
      <Note>
        After re-centring by <span style={{ fontFamily: C.mono }}>{signed(-shift)}</span> per quarter:{' '}
        {mult
          ? <>mean index = <strong style={{ fontFamily: C.mono, color: C.cyan }}>{fmt(sum / 4)}</strong> — a neutral year multiplies trend by exactly 1.</>
          : <>Σ indices = <strong style={{ fontFamily: C.mono, color: C.cyan }}>{fmt(sum, 1)}</strong> — over a full year, seasonality adds nothing net.</>}
      </Note>
    </Panel>
  );
}

const T45_NOISE = normals(45, 36).map((z) => z * 2);
const T45_TREND = Array.from({ length: 36 }, (_, t) => 100 + 1.5 * t);
const T45_SEAS = Array.from({ length: 36 }, (_, t) => 15 * Math.sin((2 * Math.PI * t) / 12));
const T45_Y = T45_TREND.map((v, t) => v + T45_SEAS[t] + T45_NOISE[t]);

export function T45Extra3() {
  const [step, setStep] = useState(0);
  const series = [T45_Y, T45_TREND, T45_Y.map((v, t) => v - T45_TREND[t])];
  const colors = [C.cyan, C.teal, C.amber];
  const notes = [
    <>Raw <span style={{ fontFamily: C.mono }}>Y_t = T_t + S_t + R_t</span>: trend, wave and noise all tangled together.</>,
    <>The centered moving average estimates <span style={{ fontFamily: C.mono }}>T_t</span> — averaging over a full period m = 12 cancels the wave.</>,
    <>Detrended <span style={{ fontFamily: C.mono }}>Y_t − T_t ≈ S_t + R_t</span>: a clean wave around zero. Averaging each calendar month of this gives the seasonal indices.</>,
  ];
  return (
    <Panel tag="4.5 · Decomposition step" title="Detrending: Watch the Trend Melt Out of the Series"
      intro="Step through classical decomposition. The same line morphs from raw data, to trend alone, to the detrended wave.">
      <BtnRow options={[{ v: 0, label: '1 · Raw Y_t' }, { v: 1, label: '2 · Trend T_t (centered MA)' }, { v: 2, label: '3 · Detrended Y_t − T_t' }]}
        value={step} onPick={setStep} />
      <LinePlot aria="Detrending morph" yMin={step === 2 ? -24 : 78} yMax={step === 2 ? 24 : 172}
        zeroLine={step === 2} series={[{ pts: series[step], color: colors[step] }]} />
      <Swap k={step}><Note color={colors[step]}>{notes[step]}</Note></Swap>
    </Panel>
  );
}

export function T45Extra4() {
  const [adjusted, setAdjusted] = useState(true);
  const [t, setT] = useState(20);
  const sa = T45_Y.map((v, i) => v - T45_SEAS[i]);
  const dRaw = ((T45_Y[t] - T45_Y[t - 1]) / T45_Y[t - 1]) * 100;
  const dSa = ((sa[t] - sa[t - 1]) / sa[t - 1]) * 100;
  return (
    <Panel tag="4.5 · Seasonal adjustment" title="Raw vs Seasonally Adjusted: Which Month Really Fell?"
      intro="Toggle seasonal adjustment, then scrub the month. Raw month-to-month changes lie; adjusted changes show true direction.">
      <BtnRow options={[{ v: 0, label: 'Raw series only' }, { v: 1, label: 'Overlay seasonally adjusted Y_t − S_t' }]}
        value={adjusted ? 1 : 0} onPick={(v) => setAdjusted(v === 1)} />
      <SliderRow label="Month t (compare with t − 1)" value={t} min={1} max={35} step={1} onChange={setT} />
      <LinePlot aria="Raw versus seasonally adjusted series" yMin={78} yMax={172}
        series={[
          { pts: T45_Y, color: C.muted, width: 2, opacity: adjusted ? 0.55 : 1 },
          { pts: sa, color: C.emerald, opacity: adjusted ? 1 : 0.12 },
        ]}
        markers={[
          { i: t, n: 36, v: T45_Y[t], color: C.magenta },
          { i: t, n: 36, v: sa[t], color: C.emerald },
        ]} />
      <Bar label="Raw month-to-month change" pct={Math.abs(dRaw) * 6} color={dRaw >= 0 ? C.teal : C.magenta} display={`${signed(dRaw, 1)}%`} />
      <Bar label="Seasonally adjusted change" pct={Math.abs(dSa) * 6} color={dSa >= 0 ? C.emerald : C.amber} display={`${signed(dSa, 1)}%`} />
      <Note color={C.emerald}>
        {Math.sign(dRaw) !== Math.sign(dSa)
          ? 'The signs disagree! The raw move is mostly the calendar, not the business — exactly the September ice-cream trap.'
          : 'Here both agree on direction, but only the adjusted number measures underlying growth.'}
      </Note>
    </Panel>
  );
}

export function T45Extra5() {
  const [cycleLen, setCycleLen] = useState(44);
  const N = 96;
  const seas = Array.from({ length: N }, (_, t) => 60 + 12 * Math.sin((2 * Math.PI * t) / 12));
  const cycle = Array.from({ length: N }, (_, t) => 60 + 12 * Math.sin((2 * Math.PI * t) / cycleLen + 0.6));
  const seasPeaks = [3, 15, 27, 39, 51, 63, 75, 87];
  return (
    <Panel tag="4.5 · Cycle vs seasonality" title="Fixed Beat vs Wandering Wave: Seasonality ≠ Cycle"
      intro="Drag the cycle length. Seasonal peaks stay locked every 12 steps; cycle peaks drift — no fixed period fits them.">
      <SliderRow label="Cycle length (steps per wave)" value={cycleLen} min={28} max={72} step={2} onChange={setCycleLen} />
      <LinePlot aria="Seasonal wave versus cyclical wave" yMin={40} yMax={80}
        series={[
          { pts: seas, color: C.cyan },
          { pts: cycle, color: C.magenta, dash: '6 4' },
        ]}
        markers={seasPeaks.map((t) => ({ i: t, n: N, v: seas[t], color: C.amber }))} />
      <Note>
        <span style={{ color: C.cyan }}>Seasonality</span> is calendar-locked (m = 12, amber peaks evenly spaced), so it gets its own
        component <span style={{ fontFamily: C.mono }}>S_t</span>. The <span style={{ color: C.magenta }}>cycle</span> ({cycleLen} steps here, and
        variable in reality) lives inside the trend-cycle <span style={{ fontFamily: C.mono }}>T_t</span> — forcing a fixed m on it misaligns every peak.
      </Note>
    </Panel>
  );
}

export function T45Extra6() {
  const [amp, setAmp] = useState(14);
  const sigma = 4;
  const noise = useMemo(() => normals(7, 48).map((z) => z * sigma), []);
  const y = noise.map((e, t) => 60 + amp * Math.sin((2 * Math.PI * t) / 12) + e);
  const varS = (amp * amp) / 2; // variance of A·sin over a full period
  const fs = Math.max(0, 1 - (sigma * sigma) / (varS + sigma * sigma));
  return (
    <Panel tag="4.5 · Seasonal strength" title="Crank the Seasonal Amplitude: F_S Follows"
      intro="Grow the seasonal wave against fixed noise. Watch seasonal strength F_S climb from invisible to dominant.">
      <SliderRow label="Seasonal amplitude A" value={amp} min={0} max={24} step={0.5} onChange={setAmp}
        fmt={(v) => fmt(v, 1)} />
      <LinePlot aria="Series with adjustable seasonal amplitude" yMin={28} yMax={92}
        series={[{ pts: y, color: C.cyan }]} />
      <Bar label="Seasonal strength F_S = 1 − Var(R)/Var(S+R)" pct={fs * 100}
        color={fs > 0.6 ? C.emerald : fs > 0.3 ? C.amber : C.magenta} display={fmt(fs)} />
      <Note>
        <span style={{ fontFamily: C.mono }}>Var(S) = A²/2 = {fmt(varS, 0)}</span>, <span style={{ fontFamily: C.mono }}>Var(R) = σ² = 16</span>.
        {fs > 0.6 ? ' F_S near 1: seasonality dominates the detrended variance — seasonal adjustment really matters.'
          : fs > 0.3 ? ' Moderate seasonality: visible, but noise still competes with the wave.'
            : ' F_S near 0: the wave drowns in noise — adjusting for it would mostly chase randomness.'}
      </Note>
    </Panel>
  );
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MONTH_COLORS = [C.cyan, C.teal, C.emerald, C.amber, C.magenta, C.cyan, C.teal, C.emerald, C.amber, C.magenta, C.teal, C.cyan];

export function T45Extra7() {
  const [sel, setSel] = useState<number[]>([0, 6]); // Jan + Jul to start
  const noise = useMemo(() => normals(11, 48).map((z) => z * 2), []);
  const y = noise.map((e, t) => 100 + 1.2 * t + 16 * Math.sin((2 * Math.PI * (t % 12)) / 12 - 1.2) + e);
  const toggle = (mIdx: number) =>
    setSel((s) => (s.includes(mIdx) ? s.filter((x) => x !== mIdx) : [...s, mIdx].sort((a, b) => a - b)));
  const W = 560, H = 220, pad = 30;
  const px = (yr: number) => pad + (yr / 3) * (W - 2 * pad);
  const py = (v: number) => H - 26 - ((v - 70) / (180 - 70)) * (H - 52);
  return (
    <Panel tag="4.5 · Subseries plot" title="Build a Month-of-Year Subseries Plot"
      intro="Tap months to add their year-by-year lines. Parallel rising lines mean stable seasonality riding on a trend.">
      <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap', marginBottom: '0.9rem' }}>
        {MONTHS.map((name, i) => (
          <motion.button key={name} whileTap={{ scale: 0.94 }} onClick={() => toggle(i)}
            aria-pressed={sel.includes(i)}
            style={{ padding: '5px 10px', borderRadius: 999, cursor: 'pointer', fontSize: '0.78rem',
              border: `1px solid ${sel.includes(i) ? MONTH_COLORS[i] : C.border}`,
              background: sel.includes(i) ? MONTH_COLORS[i] : C.layer,
              color: sel.includes(i) ? '#0b1220' : C.text, fontWeight: sel.includes(i) ? 700 : 400,
              transition: 'background .25s, color .25s' }}>
            {name}
          </motion.button>
        ))}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} style={chartStyle} role="img" aria-label="Month subseries lines across four years">
        {[0, 1, 2, 3].map((yr) => (
          <g key={yr}>
            <line x1={px(yr)} y1={16} x2={px(yr)} y2={H - 26} stroke={C.border} strokeDasharray="3 4" opacity={0.6} />
            <text x={px(yr)} y={H - 8} fill={C.muted} fontSize={11} textAnchor="middle">Year {yr + 1}</text>
          </g>
        ))}
        <AnimatePresence>
          {sel.map((mIdx) => {
            const pts = [0, 1, 2, 3].map((yr) => y[yr * 12 + mIdx]);
            const d = pts.map((v, yr) => `${yr === 0 ? 'M' : 'L'}${px(yr)},${py(v).toFixed(1)}`).join(' ');
            return (
              <motion.g key={mIdx} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <motion.path d={d} fill="none" stroke={MONTH_COLORS[mIdx]} strokeWidth={2.5}
                  initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6 }} />
                {pts.map((v, yr) => (
                  <circle key={yr} cx={px(yr)} cy={py(v)} r={4} fill={MONTH_COLORS[mIdx]} />
                ))}
                <text x={px(3) + 8} y={py(pts[3]) + 4} fill={MONTH_COLORS[mIdx]} fontSize={12} fontWeight={700}>{MONTHS[mIdx]}</text>
              </motion.g>
            );
          })}
        </AnimatePresence>
        {sel.length === 0 && (
          <text x={W / 2} y={H / 2} fill={C.muted} fontSize={13} textAnchor="middle">Pick a month above to draw its line</text>
        )}
      </svg>
      <Note>
        Each line connects the same calendar month across years. Lines that stay separated and rise together =
        stable seasonal gaps + upward trend. Lines that cross or fan out = seasonality itself is evolving (reach for STL).
      </Note>
    </Panel>
  );
}

/* ================= 4.6 Autocorrelation & ACF/PACF ================= */

/** Theoretical ACF of an AR(p) via Yule–Walker (solve ρ₁..ρ_p, then recurse). */
function arAcf(phi: number[], K: number): number[] {
  const p = phi.length;
  // Build A·ρ = b for k = 1..p:  ρ_k − Σ_{i≠k} φ_i·ρ_|k−i| = φ_k·ρ_0 (= φ_k)
  const A: number[][] = [], b: number[] = [];
  for (let k = 1; k <= p; k++) {
    const row = new Array(p).fill(0);
    row[k - 1] += 1;
    for (let i = 1; i <= p; i++) {
      const lag = Math.abs(k - i);
      if (lag === 0) continue; // ρ₀ = 1 moves to RHS
      row[lag - 1] -= phi[i - 1];
    }
    A.push(row); b.push(phi[k - 1]);
  }
  // Gaussian elimination (p ≤ 3 here)
  for (let col = 0; col < p; col++) {
    let piv = col;
    for (let r = col + 1; r < p; r++) if (Math.abs(A[r][col]) > Math.abs(A[piv][col])) piv = r;
    [A[col], A[piv]] = [A[piv], A[col]]; [b[col], b[piv]] = [b[piv], b[col]];
    for (let r = col + 1; r < p; r++) {
      const f = A[r][col] / A[col][col];
      for (let c = col; c < p; c++) A[r][c] -= f * A[col][c];
      b[r] -= f * b[col];
    }
  }
  const rho = [1, ...new Array(K).fill(0)];
  for (let k = p; k >= 1; k--) {
    let s = b[k - 1];
    for (let c = k; c < p; c++) s -= A[k - 1][c] * rho[c + 1];
    rho[k] = s / A[k - 1][k - 1];
  }
  for (let k = p + 1; k <= K; k++) {
    rho[k] = phi.reduce((acc, ph, i) => acc + ph * rho[k - i - 1], 0);
  }
  return rho.slice(1); // lags 1..K
}

/** PACF from an ACF array (lags 1..K) via Durbin–Levinson recursion. */
function pacfFromAcf(rhoIn: number[]): number[] {
  const rho = [1, ...rhoIn];
  const K = rhoIn.length;
  const out: number[] = [];
  let prev: number[] = []; // φ_{k−1,1..k−1}
  for (let k = 1; k <= K; k++) {
    let num = rho[k], den = 1;
    for (let j = 1; j < k; j++) {
      num -= prev[j - 1] * rho[k - j];
      den -= prev[j - 1] * rho[j];
    }
    const phikk = num / den;
    out.push(phikk);
    const cur = prev.map((v, j) => v - phikk * prev[k - 2 - j]);
    cur.push(phikk);
    prev = cur;
  }
  return out;
}

export function T46Extra1() {
  const [phi, setPhi] = useState(0.8);
  const rho = Array.from({ length: 10 }, (_, i) => Math.pow(phi, i + 1));
  return (
    <Panel tag="4.6 · AR(1) memory" title="AR(1) ACF Decays as φᵏ — Drag φ and Watch"
      intro="Slide the AR(1) coefficient φ. Autocorrelation at lag k is exactly φᵏ: geometric decay, flipping sign when φ is negative.">
      <SliderRow label="AR(1) coefficient φ" value={phi} min={-0.95} max={0.95} step={0.05} onChange={setPhi}
        fmt={(v) => fmt(v)} />
      <StemPlot values={rho} band={0.196} aria="AR(1) autocorrelation stems" />
      <Note>
        <span style={{ fontFamily: C.mono }}>ρ₁ = {fmt(phi)}, ρ₂ = φ² = {fmt(phi * phi)}, ρ₃ = φ³ = {fmt(phi ** 3)}</span>.{' '}
        {phi < 0
          ? 'Negative φ: the series zig-zags — high today predicts low tomorrow, so stems alternate sign.'
          : Math.abs(phi) > 0.85
            ? 'φ near 1: memory fades so slowly it mimics a random walk — check stationarity before trusting AR fits.'
            : 'Each lag multiplies memory by φ once more; the echo dies geometrically, never cutting off abruptly.'}
      </Note>
    </Panel>
  );
}

const AR_MODELS: Record<number, number[]> = { 1: [0.75], 2: [0.6, 0.25], 3: [0.5, 0.2, 0.15] };

export function T46Extra2() {
  const [p, setP] = useState(2);
  const acf = arAcf(AR_MODELS[p], 10);
  const pacf = pacfFromAcf(acf);
  return (
    <Panel tag="4.6 · PACF cutoff" title="PACF Cuts Off After Lag p — ACF Just Tails Off"
      intro="Raise the AR order p. The PACF keeps exactly p strong spikes then flatlines, while the ACF decays gradually.">
      <BtnRow options={[1, 2, 3].map((v) => ({ v, label: `AR(${v})  φ = (${AR_MODELS[v].join(', ')})` }))}
        value={p} onPick={setP} />
      <div style={{ fontSize: '0.82rem', fontWeight: 600, color: C.teal, marginBottom: 4 }}>PACF — direct effect (cuts off after p = {p})</div>
      <StemPlot values={pacf} band={0.196} cutoffAfter={p} color={C.teal} aria="PACF stems with cutoff" />
      <div style={{ fontSize: '0.82rem', fontWeight: 600, color: C.cyan, margin: '10px 0 4px' }}>ACF — total effect (tails off)</div>
      <StemPlot values={acf} band={0.196} aria="ACF stems tailing off" />
      <Note color={C.teal}>
        PACF values: <span style={{ fontFamily: C.mono }}>{pacf.slice(0, p).map((v) => fmt(v)).join(', ')}</span>, then ≈ 0.
        Lag {p + 1} only echoes through earlier lags — mute those and its direct voice vanishes. Mnemonic: <strong>PACF → AR(p)</strong>.
      </Note>
    </Panel>
  );
}

export function T46Extra3() {
  const [n, setN] = useState(100);
  const z = useMemo(() => normals(23, 20), []);
  const band = 1.96 / Math.sqrt(n);
  const r = z.map((v) => v / Math.sqrt(n)); // white-noise sample ACF ≈ N(0, 1/n)
  const outside = r.filter((v) => Math.abs(v) > band).length;
  return (
    <Panel tag="4.6 · White-noise bands" title="White Noise Inside ±1.96/√n — Longer Series, Tighter Band"
      intro="Grow the sample size n. The significance band shrinks and the noise stems shrink with it; about 1 in 20 still pokes out.">
      <SliderRow label="Series length n" value={n} min={25} max={625} step={25} onChange={setN} />
      <StemPlot values={r} band={band} aria="White noise ACF inside significance bands" />
      <Bar label="Lags outside the 95% band (expect ≈ 5% ≈ 1 of 20)" pct={(outside / 20) * 100}
        color={outside <= 2 ? C.emerald : C.amber} display={`${outside} / 20`} />
      <Note>
        Band = <span style={{ fontFamily: C.mono }}>±1.96/√{n} = ±{fmt(band, 3)}</span>. Quadrupling n halves the band.
        A lone small spike at a random lag is usually that expected 5% false alarm — trust early and seasonal lags.
      </Note>
    </Panel>
  );
}

export function T46Extra4() {
  const [r, setR] = useState(0.7);
  const xs = useMemo(() => normals(31, 90), []);
  const es = useMemo(() => normals(37, 90), []);
  const W = 560, H = 240, cx = W / 2, cy = H / 2, sc = 52;
  const clamp = (v: number) => Math.max(-2.6, Math.min(2.6, v));
  return (
    <Panel tag="4.6 · Lag scatter" title="One ACF Number = One Scatter Cloud Tightening"
      intro="Drag the lag-k autocorrelation rₖ. The (yₜ₋ₖ, yₜ) cloud morphs from round blob to tight diagonal line.">
      <SliderRow label="Autocorrelation at lag k, rₖ" value={r} min={-0.95} max={0.95} step={0.05} onChange={setR}
        fmt={(v) => fmt(v)} />
      <svg viewBox={`0 0 ${W} ${H}`} style={chartStyle} role="img" aria-label="Lag scatter plot">
        <line x1={cx} y1={10} x2={cx} y2={H - 24} stroke={C.border} />
        <line x1={20} y1={cy} x2={W - 20} y2={cy} stroke={C.border} />
        <motion.line initial={false} stroke={C.amber} strokeWidth={2} strokeDasharray="6 4"
          animate={{
            x1: cx - 2.4 * sc, y1: cy + r * 2.4 * sc,
            x2: cx + 2.4 * sc, y2: cy - r * 2.4 * sc,
          }} transition={spring} />
        {xs.map((x, i) => {
          const yv = r * x + Math.sqrt(1 - r * r) * es[i];
          return (
            <motion.circle key={i} r={3.5} fill={C.cyan} opacity={0.75} initial={false}
              animate={{ cx: cx + clamp(x) * sc, cy: cy - clamp(yv) * sc }} transition={spring} />
          );
        })}
        <text x={W - 24} y={H - 8} fill={C.muted} fontSize={12} textAnchor="end">yₜ₋ₖ →</text>
        <text x={cx + 8} y={20} fill={C.muted} fontSize={12}>yₜ ↑</text>
      </svg>
      <Note>
        <span style={{ fontFamily: C.mono }}>yₜ = rₖ·yₜ₋ₖ + √(1−rₖ²)·ε</span> with <span style={{ fontFamily: C.mono }}>rₖ = {fmt(r)}</span>.{' '}
        {Math.abs(r) < 0.2 ? 'Near zero: knowing yₜ₋ₖ tells you almost nothing about yₜ.'
          : r < 0 ? 'Negative rₖ: the cloud tilts downhill — highs follow lows.'
            : 'Strong positive rₖ: yesterday’s value nearly pins down today’s.'}
      </Note>
    </Panel>
  );
}

const MA_MODELS: Record<number, number[]> = { 1: [0.7], 2: [0.7, 0.4], 3: [0.7, 0.4, 0.25] };

export function T46Extra5() {
  const [q, setQ] = useState(2);
  const [scale, setScale] = useState(1);
  const theta = [1, ...MA_MODELS[q].map((v) => v * scale)];
  const denom = theta.reduce((a, v) => a + v * v, 0);
  const rho = Array.from({ length: 10 }, (_, i) => {
    const k = i + 1;
    if (k > q) return 0;
    let num = 0;
    for (let j = 0; j + k <= q; j++) num += theta[j] * theta[j + k];
    return num / denom;
  });
  return (
    <Panel tag="4.6 · MA(q) cutoff" title="MA(q) ACF Dies Exactly After Lag q"
      intro="Change the MA order q and shock weights θ. Stems live only up to lag q — beyond it, shocks no longer overlap.">
      <BtnRow options={[1, 2, 3].map((v) => ({ v, label: `MA(${v})  θ = (${MA_MODELS[v].join(', ')})` }))}
        value={q} onPick={setQ} />
      <SliderRow label="Scale all θ weights by" value={scale} min={0.3} max={1.4} step={0.1} onChange={setScale}
        fmt={(v) => `×${fmt(v, 1)}`} />
      <StemPlot values={rho} band={0.196} cutoffAfter={q} color={C.amber} aria="MA autocorrelation cutoff stems" />
      <Note color={C.amber}>
        <span style={{ fontFamily: C.mono }}>ρ₁ = {fmt(rho[0])}</span>
        {q >= 2 && <>, <span style={{ fontFamily: C.mono }}>ρ₂ = {fmt(rho[1])}</span></>}
        {q >= 3 && <>, <span style={{ fontFamily: C.mono }}>ρ₃ = {fmt(rho[2])}</span></>}, then exactly 0:
        an MA({q}) shock echoes for {q} step{q > 1 ? 's' : ''} and is forgotten. Mnemonic: <strong>ACF → MA(q)</strong>.
        {q === 1 && ' Note ρ₁ = θ/(1+θ²) can never exceed 0.5 for MA(1).'}
      </Note>
    </Panel>
  );
}

const LB_R = [0.08, 0.05, 0.04, 0.03, 0.02, 0.34, 0.04, 0.03, 0.02, 0.01];
const CHI2_95 = [3.84, 5.99, 7.81, 9.49, 11.07, 12.59, 14.07, 15.51, 16.92, 18.31];

export function T46Extra6() {
  const [h, setH] = useState(5);
  const n = 100;
  const contrib = LB_R.map((r, i) => (n * (n + 2) * r * r) / (n - (i + 1)));
  const Q = contrib.slice(0, h).reduce((a, b) => a + b, 0);
  const crit = CHI2_95[h - 1];
  const reject = Q > crit;
  return (
    <Panel tag="4.6 · Ljung–Box" title="Ljung–Box Q Accumulates Lag by Lag"
      intro="Extend the test horizon h. Each lag adds its squared autocorrelation to Q — one big leftover spike tips the verdict.">
      <SliderRow label="Lags tested, h (residuals, n = 100)" value={h} min={1} max={10} step={1} onChange={setH} />
      <StemPlot values={LB_R} band={0.196} cutoffAfter={h} aria="Residual autocorrelations feeding Ljung-Box Q" />
      <Bar label={`Q = n(n+2)·Σ rₖ²/(n−k), k = 1..${h}`} pct={Math.min(100, (Q / 22) * 100)}
        color={reject ? C.magenta : C.emerald} display={fmt(Q, 1)} />
      <Bar label={`χ² 5% critical value (df = ${h})`} pct={(crit / 22) * 100} color={C.muted} display={fmt(crit, 1)} />
      <Swap k={reject ? 'reject' : 'pass'}>
        <Note color={reject ? C.magenta : C.emerald}>
          {reject
            ? <>Q = {fmt(Q, 1)} &gt; {fmt(crit, 1)}: reject white noise. The lag-6 spike (r₆ = 0.34) added ≈ {fmt(contrib[5], 1)} to Q in one step — structure remains in the residuals.</>
            : <>Q = {fmt(Q, 1)} &lt; {fmt(crit, 1)}: no significant autocorrelation up to lag {h}. For residuals, this “fail to reject” (p &gt; 0.05) is the good outcome. Push h to 6…</>}
        </Note>
      </Swap>
    </Panel>
  );
}

const DIFF_CASES: Array<{ label: string; rho: number[]; note: React.ReactNode }> = [
  {
    label: 'White noise εₜ',
    rho: [0.03, -0.02, 0.04, -0.01, 0.02, -0.03, 0.01, 0, -0.02, 0.02],
    note: <>No memory at any lag — every stem sits inside the band. This is the target for model residuals.</>,
  },
  {
    label: 'Differenced white noise Δεₜ',
    rho: [-0.5, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    note: <><strong>Over-differencing!</strong> Δεₜ = εₜ − εₜ₋₁ shares −εₜ₋₁ with its neighbour, forcing
      <span style={{ fontFamily: C.mono }}> ρ₁ = −σ²/2σ² = −0.5</span>. A strong negative lag-1 stem screams “you differenced once too often”.</>,
  },
  {
    label: 'Random walk yₜ (levels)',
    rho: [0.97, 0.94, 0.91, 0.88, 0.85, 0.82, 0.79, 0.76, 0.73, 0.7],
    note: <>Stems near +1 decaying slowly = non-stationary levels. Do not read AR/MA orders off this — difference first.</>,
  },
  {
    label: 'Differenced random walk Δyₜ',
    rho: [0.02, -0.03, 0.01, 0.04, -0.02, 0.01, 0, -0.01, 0.03, -0.02],
    note: <>One difference turns the random walk back into its white-noise shocks εₜ. Now ACF/PACF reading is valid.</>,
  },
];

export function T46Extra7() {
  const [sel, setSel] = useState(2);
  const c = DIFF_CASES[sel];
  return (
    <Panel tag="4.6 · Differencing" title="Differencing Rewrites the ACF — Too Much Backfires"
      intro="Compare levels and differences. Correct differencing flattens the ACF; over-differencing stamps a −0.5 spike at lag 1.">
      <BtnRow options={DIFF_CASES.map((d, i) => ({ v: i, label: d.label }))} value={sel} onPick={setSel} />
      <StemPlot values={c.rho} band={0.196}
        color={sel === 1 ? C.magenta : C.cyan} aria="ACF under differencing choices" />
      <Swap k={sel}><Note color={sel === 1 ? C.magenta : C.cyan}>{c.note}</Note></Swap>
    </Panel>
  );
}
