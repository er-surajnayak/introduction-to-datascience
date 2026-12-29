'use client';

/**
 * Topic53Visuals — teaching interactives for Topic 5.3 Feature Scaling.
 * Every animation shows cause → effect: ranges morph, neighbours flip,
 * the loss bowl rounds, outliers compress, leakage moves mu.
 * All numbers are computed live from the lesson dataset
 * (age [22..50], income [30000..120000]) unless labelled illustrative.
 */
import React, { useState } from 'react';
import { Tag } from '@carbon/react';
import { AnimatePresence, motion } from 'framer-motion';

/* ---------- shared helpers (same pattern as Topic41to42Visuals) ---------- */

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
          aria-pressed={value === o.v}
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

/* ---------- data + math (lesson dataset, computed live) ---------- */

const AGE = [22, 28, 35, 42, 50];
const INC = [30000, 45000, 60000, 85000, 120000];
const mean = (a: number[]) => a.reduce((s, v) => s + v, 0) / a.length;
const popSd = (a: number[]) => { const m = mean(a); return Math.sqrt(mean(a.map((v) => (v - m) ** 2))); };
const quantile = (a: number[], q: number) => {
  const s = [...a].sort((x, y) => x - y);
  const pos = (s.length - 1) * q, lo = Math.floor(pos);
  return s[lo] + (s[Math.min(lo + 1, s.length - 1)] - s[lo]) * (pos - lo);
};
const f2 = (v: number) => v.toFixed(2);
const f3 = (v: number) => v.toFixed(3);
const rs = (v: number) => `Rs ${Math.round(v).toLocaleString('en-IN')}`;
const MU_AGE = mean(AGE), SD_AGE = popSd(AGE), MU_INC = mean(INC), SD_INC = popSd(INC);

/** Horizontal dot track; positions are % and morph with springs. */
function Track({ label, points, color, axis }: {
  label: string; points: Array<{ pct: number; title: string }>; color: string; axis: string;
}) {
  return (
    <div style={{ marginBottom: 12 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: C.sub, marginBottom: 4 }}>
        <span>{label}</span><span style={{ fontFamily: C.mono, fontSize: '0.72rem' }}>{axis}</span>
      </div>
      <div role="img" aria-label={`${label} dot track`}
        style={{ position: 'relative', height: 30, background: C.layer, border: `1px solid ${C.border}`, borderRadius: 8 }}>
        {points.map((p, i) => (
          <motion.div key={i} title={p.title}
            animate={{ left: `${Math.max(1.5, Math.min(98.5, p.pct))}%` }} transition={spring}
            style={{ position: 'absolute', top: '50%', width: 15, height: 15, borderRadius: '50%',
              transform: 'translate(-50%, -50%)', background: color, border: '2px solid #fff', opacity: 0.9 }} />
        ))}
      </div>
    </div>
  );
}

/* ================= 5.3 visuals ================= */

export function T53Early1() {
  const [mode, setMode] = useState<'raw' | 'std' | 'minmax'>('raw');
  const map = (vals: number[], mu: number, sd: number) => vals.map((v) => {
    if (mode === 'raw') return (v / 120000) * 100;              // one shared raw axis
    if (mode === 'std') return (((v - mu) / sd) + 2) / 4 * 100; // z in [-2, 2]
    return ((v - Math.min(...vals)) / (Math.max(...vals) - Math.min(...vals))) * 100;
  });
  const range = (vals: number[], mu: number, sd: number) =>
    mode === 'raw' ? Math.max(...vals) - Math.min(...vals)
    : mode === 'std' ? (Math.max(...vals) - Math.min(...vals)) / sd : 1;
  const rAge = range(AGE, MU_AGE, SD_AGE), rInc = range(INC, MU_INC, SD_INC);
  return (
    <Panel tag="5.3 · Ranges morph" title="Raw → Standardised → MinMax: Watch Age Appear"
      intro="Same five customers on both tracks. Raw shares one axis, so age collapses to a dot; scaling gives each feature its own fair ruler.">
      <BtnRow options={[
        { v: 'raw' as const, label: 'Raw units' },
        { v: 'std' as const, label: 'Standardised (z)' },
        { v: 'minmax' as const, label: 'MinMax [0, 1]' },
      ]} value={mode} onPick={setMode} />
      <Track label="Age (years)" color={C.cyan} axis={mode === 'raw' ? '0 → 120000 shared axis' : mode === 'std' ? 'z: -2 → +2' : '0 → 1'}
        points={map(AGE, MU_AGE, SD_AGE).map((pct, i) => ({ pct, title: `age ${AGE[i]}` }))} />
      <Track label="Income (rupees)" color={C.amber} axis={mode === 'raw' ? '0 → 120000 shared axis' : mode === 'std' ? 'z: -2 → +2' : '0 → 1'}
        points={map(INC, MU_INC, SD_INC).map((pct, i) => ({ pct, title: rs(INC[i]) }))} />
      <Bar label="Age range on this scale" pct={mode === 'raw' ? (rAge / 120000) * 100 : mode === 'std' ? (rAge / 4) * 100 : 100}
        color={C.cyan} display={mode === 'raw' ? '28 years' : f2(rAge)} />
      <Bar label="Income range on this scale" pct={mode === 'raw' ? (rInc / 120000) * 100 : mode === 'std' ? (rInc / 4) * 100 : 100}
        color={C.amber} display={mode === 'raw' ? rs(rInc) : f2(rInc)} />
      <Swap k={mode}>
        <Note color={mode === 'raw' ? C.magenta : C.emerald}>
          {mode === 'raw' && 'Raw: income range 90,000 vs age range 28. Any magnitude-reading model hears income only.'}
          {mode === 'std' && `Standardised: ranges ${f2(rAge)} vs ${f2(rInc)} sigma — nearly equal voice, shape preserved.`}
          {mode === 'minmax' && 'MinMax: both ranges exactly 1. Bounded, but the extremes (min/max) define everything.'}
        </Note>
      </Swap>
    </Panel>
  );
}

export function T53Early2() {
  const [income, setIncome] = useState(120000);
  const z = (income - MU_INC) / SD_INC;
  const W = 560, H = 120, pad = 36;
  const x = (zz: number) => pad + ((zz + 2) / 5) * (W - 2 * pad); // z in [-2, 3]
  const band = Math.abs(z) <= 1 ? 'within 1 sigma of average — ordinary'
    : Math.abs(z) <= 2 ? 'between 1 and 2 sigma — noticeably unusual'
    : 'beyond 2 sigma — rare, check if it is an outlier';
  return (
    <Panel tag="5.3 · Z-score ruler" title="Slide Income Along the Sigma Ruler"
      intro={`Income mu = ${rs(MU_INC)}, sigma = ${rs(SD_INC)}. Drag the value; z counts sigmas from the mean.`}>
      <SliderRow label="Income" value={income} min={10000} max={160000} step={5000}
        onChange={setIncome} fmt={(v) => rs(v)} />
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Z-score ruler with sigma bands"
        style={{ width: '100%', display: 'block', background: C.layer, border: `1px solid ${C.border}`, borderRadius: 8 }}>
        <rect x={x(-2)} y={44} width={x(2) - x(-2)} height={22} fill={C.teal} opacity={0.18} />
        <rect x={x(-1)} y={44} width={x(1) - x(-1)} height={22} fill={C.teal} opacity={0.3} />
        {[-2, -1, 0, 1, 2, 3].map((zz) => (
          <g key={zz}>
            <line x1={x(zz)} y1={38} x2={x(zz)} y2={72} stroke={zz === 0 ? C.cyan : C.border} strokeWidth={zz === 0 ? 2.5 : 1} />
            <text x={x(zz)} y={90} fill={C.muted} fontSize={10} textAnchor="middle" fontFamily={C.mono}>
              {zz === 0 ? 'mu' : `${zz > 0 ? '+' : ''}${zz}σ`}
            </text>
            <text x={x(zz)} y={30} fill={C.muted} fontSize={9} textAnchor="middle" fontFamily={C.mono}>
              {Math.round((MU_INC + zz * SD_INC) / 1000)}k
            </text>
          </g>
        ))}
        <motion.g animate={{ x: x(Math.max(-2, Math.min(3, z))) }} transition={spring}>
          <polygon points="0,44 -8,26 8,26" fill={C.amber} />
          <line x1={0} y1={44} x2={0} y2={70} stroke={C.amber} strokeWidth={3} />
        </motion.g>
      </svg>
      <Note color={Math.abs(z) > 2 ? C.magenta : C.cyan}>
        <span style={{ fontFamily: C.mono }}>z = ({income.toLocaleString('en-IN')} − 68000) / 31717.5 = {f3(z)}</span>
        {' '}— {band}. The richest lesson customer ({rs(120000)}) sits at z = +1.639.
      </Note>
    </Panel>
  );
}

export function T53Mid1() {
  const [scaled, setScaled] = useState(false);
  // A query; P far in age/near income; Q near in age/far income — nearest flips.
  const A = [22, 30000], P = [50, 32000], Q = [24, 60000];
  const zs = ([a, i]: number[]) => [(a - MU_AGE) / SD_AGE, (i - MU_INC) / SD_INC];
  const pts = scaled ? [zs(A), zs(P), zs(Q)] : [A, P, Q];
  const dist = (u: number[], v: number[]) => Math.hypot(u[0] - v[0], u[1] - v[1]);
  const dP = dist(pts[0], pts[1]), dQ = dist(pts[0], pts[2]);
  const nearest = dP < dQ ? 'P' : 'Q';
  const W = 520, H = 260, pad = 44;
  const sx = (v: number) => scaled ? pad + ((v + 2) / 4) * (W - 2 * pad) : pad + ((v - 15) / 40) * (W - 2 * pad);
  const sy = (v: number) => scaled ? H - pad - ((v + 2) / 4) * (H - 2 * pad) : H - pad - ((v - 20000) / 50000) * (H - 2 * pad);
  const names = ['A (22, 30k)', 'P (50, 32k)', 'Q (24, 60k)'];
  const cols = [C.cyan, C.magenta, C.amber];
  return (
    <Panel tag="5.3 · Distance distortion" title="Nearest Neighbour Flips When You Scale"
      intro="Who is closest to customer A? Raw distance says P (income twin, 28 years older). Standardised distance says Q.">
      <BtnRow options={[{ v: 0, label: 'Raw distance' }, { v: 1, label: 'Standardised distance' }]}
        value={scaled ? 1 : 0} onPick={(v) => setScaled(v === 1)} />
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Scatter of customers A, P and Q"
        style={{ width: '100%', display: 'block', background: C.layer, border: `1px solid ${C.border}`, borderRadius: 8 }}>
        {[1, 2].map((i) => (
          <motion.line key={i} transition={spring}
            animate={{ x1: sx(pts[0][0]), y1: sy(pts[0][1]), x2: sx(pts[i][0]), y2: sy(pts[i][1]) }}
            stroke={(i === 1 ? nearest === 'P' : nearest === 'Q') ? C.emerald : C.muted}
            strokeWidth={(i === 1 ? nearest === 'P' : nearest === 'Q') ? 3.5 : 1.5} strokeDasharray="6 4" />
        ))}
        {pts.map((p, i) => (
          <g key={i}>
            <motion.circle animate={{ cx: sx(p[0]), cy: sy(p[1]) }} transition={spring} r={i === 0 ? 10 : 8}
              fill={cols[i]} stroke="#fff" strokeWidth={1.5} />
            <motion.text animate={{ x: sx(p[0]) + 13, y: sy(p[1]) - 8 }} transition={spring}
              fill={C.text} fontSize={12} fontFamily={C.mono}>{names[i]}</motion.text>
          </g>
        ))}
        <text x={W / 2} y={H - 8} fill={C.muted} fontSize={11} textAnchor="middle">
          {scaled ? 'age z-score →' : 'age (years) →'}
        </text>
        <text x={10} y={18} fill={C.muted} fontSize={11}>{scaled ? 'income z ↑' : 'income ↑'}</text>
      </svg>
      <div style={{ marginTop: 10 }}>
        <Bar label="Distance A–P" pct={scaled ? (dP / 3.2) * 100 : (dP / 32000) * 100}
          color={nearest === 'P' ? C.emerald : C.magenta} display={scaled ? f3(dP) : dP.toFixed(1)} />
        <Bar label="Distance A–Q" pct={scaled ? (dQ / 3.2) * 100 : (dQ / 32000) * 100}
          color={nearest === 'Q' ? C.emerald : C.amber} display={scaled ? f3(dQ) : dQ.toFixed(1)} />
      </div>
      <Swap k={scaled ? 's' : 'r'}>
        <Note color={scaled ? C.emerald : C.magenta}>
          {scaled
            ? `Scaled: A–Q = ${f3(dQ)} beats A–P = ${f3(dP)}. Age and income vote equally, so the age-twin wins. KNN now finds genuinely similar customers.`
            : `Raw: A–P = ${dP.toFixed(1)} beats A–Q = ${dQ.toFixed(1)} — a 28-year age gap counts for almost nothing next to rupees.`}
        </Note>
      </Swap>
    </Panel>
  );
}

export function T53Mid2() {
  const [scaled, setScaled] = useState(false);
  const cx = 280, cy = 115;
  const zigzag: Array<[number, number]> = [[55, 45], [170, 185], [120, 70], [215, 165], [190, 85], [245, 140], [cx, cy]];
  const direct: Array<[number, number]> = zigzag.map((_, i) => [55 + (cx - 55) * (i / 6), 45 + (cy - 45) * (i / 6)]);
  const path = scaled ? direct : zigzag;
  const d = path.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x},${y}`).join(' ');
  const varRatio = (SD_INC / SD_AGE) ** 2;
  return (
    <Panel tag="5.3 · Gradient descent" title="Elongated Bowl → Round Bowl"
      intro="Loss contours over (age coefficient, income coefficient). Unscaled, curvature differs by the variance ratio; descent zigzags.">
      <BtnRow options={[{ v: 0, label: 'Raw features' }, { v: 1, label: 'Standardised features' }]}
        value={scaled ? 1 : 0} onPick={(v) => setScaled(v === 1)} />
      <svg viewBox="0 0 560 230" role="img" aria-label="Loss bowl contours and descent path"
        style={{ width: '100%', display: 'block', background: C.layer, border: `1px solid ${C.border}`, borderRadius: 8 }}>
        {[1, 0.68, 0.38].map((s, i) => (
          <motion.ellipse key={i} cx={cx} cy={cy} transition={spring}
            animate={{ rx: (scaled ? 150 : 245) * s, ry: (scaled ? 95 : 58) * s }}
            fill="none" stroke={i === 2 ? C.teal : C.border} strokeWidth={i === 2 ? 2 : 1.4} opacity={0.9 - i * 0.15} />
        ))}
        <motion.path animate={{ d }} transition={spring} fill="none"
          stroke={scaled ? C.emerald : C.magenta} strokeWidth={3} strokeLinejoin="round" strokeLinecap="round" />
        {path.map(([x, y], i) => (
          <motion.circle key={i} animate={{ cx: x, cy: y }} transition={spring} r={5}
            fill={scaled ? C.emerald : C.magenta} stroke="#fff" strokeWidth={1} />
        ))}
        <circle cx={cx} cy={cy} r={6} fill={C.cyan} stroke="#fff" strokeWidth={1.5} />
        <text x={cx + 12} y={cy - 10} fill={C.text} fontSize={11} fontFamily={C.mono}>optimum</text>
        <text x={280} y={222} fill={C.muted} fontSize={11} textAnchor="middle">age coefficient →</text>
        <text x={10} y={20} fill={C.muted} fontSize={11}>income coefficient ↑</text>
      </svg>
      <div style={{ marginTop: 10 }}>
        <Bar label="Curvature (variance) ratio, income ÷ age — log scale"
          pct={scaled ? 4 : (Math.log10(varRatio) / 7.2) * 100}
          color={scaled ? C.emerald : C.magenta}
          display={scaled ? '≈ 1 (equal)' : `≈ ${(varRatio / 1e6).toFixed(1)} million`} />
      </div>
      <Swap k={scaled ? 's' : 'r'}>
        <Note color={scaled ? C.emerald : C.magenta}>
          {scaled
            ? 'Standardised: both variances = 1, bowl near-round. One learning rate suits both axes; descent walks straight in (illustrative path).'
            : 'Raw: steep across income, flat along age. A safe step for one axis crawls on the other — zigzag, slow, or divergent (illustrative path).'}
        </Note>
      </Swap>
    </Panel>
  );
}

export function T53MainLab() {
  const [outlier, setOutlier] = useState(500000);
  const [scaler, setScaler] = useState<'minmax' | 'standard' | 'robust'>('minmax');
  const all = [...INC, outlier];
  const transform = (v: number) => {
    if (scaler === 'minmax') return (v - Math.min(...all)) / (Math.max(...all) - Math.min(...all));
    if (scaler === 'standard') return (v - mean(all)) / popSd(all);
    return (v - quantile(all, 0.5)) / (quantile(all, 0.75) - quantile(all, 0.25));
  };
  const domain: Record<typeof scaler, [number, number]> = { minmax: [0, 1], standard: [-1.5, 2.5], robust: [-1, 2] };
  const [lo, hi] = domain[scaler];
  const ordinary = INC.map(transform);
  const spread = Math.max(...ordinary) - Math.min(...ordinary);
  return (
    <Panel tag="5.3 · Main lab · Outliers" title="One Rich Outlier: Who Compresses, Who Stays Calm?"
      intro="A sixth customer joins with a huge income. The scaler is fit including them — watch the five ordinary incomes.">
      <SliderRow label="Outlier income" value={outlier} min={120000} max={600000} step={10000}
        onChange={setOutlier} fmt={(v) => rs(v)} />
      <BtnRow options={[
        { v: 'minmax' as const, label: 'MinMaxScaler' },
        { v: 'standard' as const, label: 'StandardScaler' },
        { v: 'robust' as const, label: 'RobustScaler' },
      ]} value={scaler} onPick={setScaler} />
      <Track label="Five ordinary incomes (scaled)" color={C.cyan} axis={`${lo} → ${hi}`}
        points={ordinary.map((t, i) => ({ pct: ((t - lo) / (hi - lo)) * 100, title: `${rs(INC[i])} → ${f3(t)}` }))} />
      <Track label="Outlier (scaled, clipped at edge if off-scale)" color={C.magenta} axis={`${lo} → ${hi}`}
        points={[{ pct: ((transform(outlier) - lo) / (hi - lo)) * 100, title: `${rs(outlier)} → ${f3(transform(outlier))}` }]} />
      <Bar label="Spread of the five ordinary incomes after scaling"
        pct={scaler === 'minmax' ? spread * 100 : (spread / 3) * 100}
        color={scaler === 'robust' ? C.emerald : scaler === 'minmax' ? C.magenta : C.amber}
        display={f3(spread)} />
      <div style={{ fontSize: '0.8rem', color: C.sub, fontFamily: C.mono }}>
        ordinary scaled values: {ordinary.map(f3).join(' · ')} | outlier: {f3(transform(outlier))}
      </div>
      <Swap k={scaler}>
        <Note color={scaler === 'robust' ? C.emerald : scaler === 'minmax' ? C.magenta : C.amber}>
          {scaler === 'minmax' && 'MinMax: the outlier owns 1.0 and everyone ordinary is crushed toward 0 — differences between them nearly vanish.'}
          {scaler === 'standard' && 'Standard: mean and sigma get dragged toward the outlier, so ordinary z-scores huddle together below zero.'}
          {scaler === 'robust' && 'Robust: median and IQR ignore the tail. Ordinary spread stays wide; only the outlier itself flies off-scale.'}
        </Note>
      </Swap>
    </Panel>
  );
}

export function T53Mid3() {
  const [leaky, setLeaky] = useState(false);
  const trainInc = [60000, 30000, 85000], testInc = [45000, 120000];
  const mu = leaky ? MU_INC : mean(trainInc);
  const sd = leaky ? SD_INC : popSd(trainInc);
  const x = (v: number) => ((v - 15000) / (135000 - 15000)) * 100;
  const zRich = (120000 - mu) / sd;
  return (
    <Panel tag="5.3 · Leakage" title="Fit on Train vs Fit on All: Test Data Moves Mu"
      intro="Train incomes (cyan) and test incomes (amber). Fitting on all rows lets the rich test customer drag mu and sigma.">
      <BtnRow options={[{ v: 0, label: 'Fit on train only (correct)' }, { v: 1, label: 'Fit on all data (leakage)' }]}
        value={leaky ? 1 : 0} onPick={(v) => setLeaky(v === 1)} />
      <div role="img" aria-label="Train and test incomes with fitted mean marker"
        style={{ position: 'relative', height: 86, background: C.layer, border: `1px solid ${C.border}`, borderRadius: 8, marginBottom: 8 }}>
        <motion.div animate={{ left: `${x(mu - sd)}%`, width: `${x(mu + sd) - x(mu - sd)}%` }} transition={spring}
          style={{ position: 'absolute', top: 8, height: 70, background: C.teal, opacity: 0.16, borderRadius: 6 }} />
        <motion.div animate={{ left: `${x(mu)}%` }} transition={spring}
          style={{ position: 'absolute', top: 4, width: 3, height: 78, background: leaky ? C.magenta : C.cyan, transform: 'translateX(-50%)' }} />
        {trainInc.map((v, i) => (
          <div key={`tr${i}`} title={`train ${rs(v)}`} style={{ position: 'absolute', left: `${x(v)}%`, top: 22, width: 15, height: 15,
            borderRadius: '50%', transform: 'translate(-50%,-50%)', background: C.cyan, border: '2px solid #fff' }} />
        ))}
        {testInc.map((v, i) => (
          <div key={`te${i}`} title={`test ${rs(v)}`} style={{ position: 'absolute', left: `${x(v)}%`, top: 60, width: 15, height: 15,
            borderRadius: '50%', transform: 'translate(-50%,-50%)', background: C.amber, border: '2px solid #fff' }} />
        ))}
        <span style={{ position: 'absolute', left: 8, top: 12, fontSize: '0.7rem', color: C.cyan }}>train</span>
        <span style={{ position: 'absolute', left: 8, top: 50, fontSize: '0.7rem', color: C.amber }}>test</span>
      </div>
      <div style={{ fontSize: '0.82rem', color: C.sub, fontFamily: C.mono }}>
        fitted mu = {rs(mu)} · sigma = {rs(sd)} · rich test row z = {f3(zRich)}
      </div>
      <Swap k={leaky ? 'l' : 'c'}>
        <Note color={leaky ? C.magenta : C.emerald}>
          {leaky
            ? 'Leakage: mu rose to Rs 68,000 because test rows were in the fit. The rich test row now looks ordinary (z = 1.639) — validation flatters you.'
            : 'Correct: mu = Rs 58,333 from train alone. The rich test row stands out at z = 2.743 — honest surprise, exactly what test data is for.'}
        </Note>
      </Swap>
    </Panel>
  );
}

export function T53Mid4() {
  const [std, setStd] = useState(false);
  // OLS of monthly spend on age+income, solved live via centred 2x2 normal equations.
  const y = [1200, 1800, 2400, 3300, 4600];
  const sxx = AGE.reduce((s, v) => s + (v - MU_AGE) ** 2, 0);
  const sii = INC.reduce((s, v) => s + (v - MU_INC) ** 2, 0);
  const sxi = AGE.reduce((s, v, i) => s + (v - MU_AGE) * (INC[i] - MU_INC), 0);
  const sxy = AGE.reduce((s, v, i) => s + (v - MU_AGE) * (y[i] - mean(y)), 0);
  const siy = INC.reduce((s, v, i) => s + (v - MU_INC) * (y[i] - mean(y)), 0);
  const det = sxx * sii - sxi * sxi;
  const bAge = (sxy * sii - siy * sxi) / det;
  const bInc = (siy * sxx - sxy * sxi) / det;
  const shown = std
    ? [{ label: 'Age coefficient (per 1 sigma = 9.9 yrs)', v: bAge * SD_AGE, c: C.cyan },
       { label: 'Income coefficient (per 1 sigma = Rs 31,718)', v: bInc * SD_INC, c: C.amber }]
    : [{ label: 'Age coefficient (per year)', v: bAge, c: C.cyan },
       { label: 'Income coefficient (per rupee)', v: bInc, c: C.amber }];
  const max = Math.max(...shown.map((s) => s.v));
  const pred1 = mean(y) + bAge * (AGE[0] - MU_AGE) + bInc * (INC[0] - MU_INC);
  return (
    <Panel tag="5.3 · Coefficients" title="Same Model, Honest Comparison After Standardising"
      intro="Predicting monthly spend from age + income. Raw coefficients lie about importance; per-sigma coefficients do not.">
      <BtnRow options={[{ v: 0, label: 'Raw coefficients' }, { v: 1, label: 'Standardised coefficients' }]}
        value={std ? 1 : 0} onPick={(v) => setStd(v === 1)} />
      {shown.map((s) => (
        <Bar key={s.label} label={s.label} pct={(s.v / max) * 100} color={s.c}
          display={s.v < 1 ? s.v.toFixed(3) : s.v.toFixed(1)} />
      ))}
      <div style={{ fontSize: '0.82rem', color: C.sub, fontFamily: C.mono }}>
        prediction for customer 1 either way: Rs {pred1.toFixed(1)} (OLS invariance)
      </div>
      <Swap k={std ? 's' : 'r'}>
        <Note color={std ? C.emerald : C.magenta}>
          {std
            ? `Per 1-sigma move: income ≈ Rs ${(bInc * SD_INC).toFixed(0)} vs age ≈ Rs ${(bAge * SD_AGE).toFixed(0)}. Income is the stronger driver — and Ridge/Lasso would now penalise both fairly.`
            : 'Raw: age 14.3 “beats” income 0.033 — but that is per-year vs per-rupee. Comparing them is comparing kilograms with kilometres.'}
        </Note>
      </Swap>
    </Panel>
  );
}

export function T53PostCode() {
  const [outliers, setOutliers] = useState<'yes' | 'no'>('no');
  const [bounds, setBounds] = useState<'yes' | 'no'>('no');
  const [model, setModel] = useState<'tree' | 'magnitude' | 'ols'>('magnitude');
  const rec = model === 'tree'
    ? { name: 'No scaling needed', code: '# trees split on order — scaling changes nothing', why: 'Split thresholds just rescale; the tree structure and predictions are identical.', color: C.teal }
    : bounds === 'yes' && outliers === 'yes'
    ? { name: 'RobustScaler + clip', code: 'RobustScaler()  # then clip scaled values to a sane range', why: 'MinMax would be crushed by outliers. Robust keeps spread; clipping enforces your bounds afterwards.', color: C.amber }
    : bounds === 'yes'
    ? { name: 'MinMaxScaler', code: 'MinMaxScaler(feature_range=(0, 1))', why: 'Clean data and a hard [0, 1] requirement (e.g. image-like inputs, some neural nets): MinMax is exact.', color: C.cyan }
    : outliers === 'yes'
    ? { name: 'RobustScaler', code: 'RobustScaler()  # (x - median) / IQR', why: 'Median and IQR ignore the tail, so ordinary rows keep their spread.', color: C.emerald }
    : { name: 'StandardScaler', code: 'StandardScaler()  # z = (x - mu) / sigma', why: 'The default for gradient descent, Ridge/Lasso, KNN, SVM and PCA on roughly symmetric data.', color: C.cyan };
  return (
    <Panel tag="5.3 · Scaler chooser" title="Answer Three Questions, Get a Scaler"
      intro="Distribution, bounds, and model type decide. Flip the answers and watch the recommendation change.">
      <div style={{ fontSize: '0.82rem', color: C.sub, marginBottom: 4 }}>Heavy outliers or long tails?</div>
      <BtnRow options={[{ v: 'no' as const, label: 'No, roughly symmetric' }, { v: 'yes' as const, label: 'Yes, outliers present' }]}
        value={outliers} onPick={setOutliers} />
      <div style={{ fontSize: '0.82rem', color: C.sub, marginBottom: 4 }}>Must inputs lie in a fixed range like [0, 1]?</div>
      <BtnRow options={[{ v: 'no' as const, label: 'No bound required' }, { v: 'yes' as const, label: 'Yes, hard bounds' }]}
        value={bounds} onPick={setBounds} />
      <div style={{ fontSize: '0.82rem', color: C.sub, marginBottom: 4 }}>Model family?</div>
      <BtnRow options={[
        { v: 'magnitude' as const, label: 'GD / Ridge / KNN / SVM / PCA' },
        { v: 'tree' as const, label: 'Tree / forest' },
        { v: 'ols' as const, label: 'Plain OLS' },
      ]} value={model} onPick={setModel} />
      <Swap k={rec.name + model}>
        <Note color={rec.color}>
          <strong style={{ color: C.text }}>{model === 'ols' ? 'StandardScaler (for interpretation)' : rec.name}</strong>
          <div style={{ fontFamily: C.mono, fontSize: '0.8rem', margin: '4px 0' }}>
            {model === 'ols' ? 'StandardScaler()  # predictions unchanged; coefficients comparable' : rec.code}
          </div>
          {model === 'ols'
            ? 'Plain OLS predictions are scale-invariant, but standardised coefficients compare per-sigma effects — worth it for reporting.'
            : rec.why}
          {' '}Whatever you pick: fit on train only.
        </Note>
      </Swap>
    </Panel>
  );
}

const CAPSTONE = [
  {
    q: 'KNN recommender on age (years) + income (rupees). Preprocessing?',
    options: ['No scaling — KNN handles units', 'StandardScaler fit on train, transform both', 'MinMaxScaler fit on all data'],
    answer: 1,
    why: 'KNN reads raw distance: income would drown age. Standardise, and fit on train only to avoid leakage.',
  },
  {
    q: 'Ridge regression, salary feature has a few crore-level outliers. Scaler?',
    options: ['RobustScaler', 'MinMaxScaler', 'None — Ridge is linear'],
    answer: 0,
    why: 'Ridge penalises coefficient squares, so scaling is essential; outliers demand median/IQR robustness.',
  },
  {
    q: 'Random forest on the same age + income data. Scaling?',
    options: ['StandardScaler, always', 'MinMaxScaler, always', 'Not needed — splits use order only'],
    answer: 2,
    why: 'Trees are invariant to monotone rescaling. Scaling is harmless but pointless here.',
  },
];

export function T53Capstone() {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const done = idx >= CAPSTONE.length;
  const item = CAPSTONE[Math.min(idx, CAPSTONE.length - 1)];
  const pick = (i: number) => {
    if (picked !== null) return;
    setPicked(i);
    if (i === item.answer) setScore((s) => s + 1);
  };
  return (
    <Panel tag="5.3 · Capstone" title="Scenario Challenge: Scale or Not, and How?"
      intro="Three production situations. Pick the preprocessing you would ship; feedback is immediate.">
      {!done ? (
        <>
          <div style={{ fontSize: '0.85rem', marginBottom: 8 }}>
            <strong>Scenario {idx + 1} of {CAPSTONE.length}.</strong> {item.q}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {item.options.map((o, i) => {
              const state = picked === null ? 'idle' : i === item.answer ? 'right' : i === picked ? 'wrong' : 'idle';
              return (
                <motion.button key={o} whileTap={{ scale: 0.98 }} onClick={() => pick(i)}
                  aria-pressed={picked === i}
                  style={{ textAlign: 'left', padding: '9px 12px', borderRadius: 8, cursor: picked === null ? 'pointer' : 'default',
                    fontSize: '0.85rem', color: C.text, background: C.layer,
                    border: `1px solid ${state === 'right' ? C.emerald : state === 'wrong' ? C.magenta : C.border}` }}>
                  {o}{state === 'right' ? ' ✓' : state === 'wrong' ? ' ✗' : ''}
                </motion.button>
              );
            })}
          </div>
          {picked !== null && (
            <Swap k={`fb-${idx}`}>
              <Note color={picked === item.answer ? C.emerald : C.magenta}>
                {picked === item.answer ? 'Correct. ' : 'Not quite. '}{item.why}
                <div style={{ marginTop: 8 }}>
                  <motion.button whileTap={{ scale: 0.96 }}
                    onClick={() => { setIdx(idx + 1); setPicked(null); }}
                    style={{ padding: '6px 14px', borderRadius: 999, cursor: 'pointer', fontSize: '0.8rem',
                      border: `1px solid ${C.cyan}`, background: C.cyan, color: '#0b1220', fontWeight: 700 }}>
                    {idx + 1 === CAPSTONE.length ? 'See score' : 'Next scenario'}
                  </motion.button>
                </div>
              </Note>
            </Swap>
          )}
        </>
      ) : (
        <Swap k="done">
          <Note color={score === CAPSTONE.length ? C.emerald : C.amber}>
            Score: {score} / {CAPSTONE.length}.{' '}
            {score === CAPSTONE.length
              ? 'Pipeline-ready: magnitude models scaled, outliers robust, trees left alone, everything fit on train.'
              : 'Revisit the rule: distance, penalty or gradient descent → scale; outliers → Robust; trees → skip; always fit on train.'}
            <div style={{ marginTop: 8 }}>
              <motion.button whileTap={{ scale: 0.96 }}
                onClick={() => { setIdx(0); setPicked(null); setScore(0); }}
                style={{ padding: '6px 14px', borderRadius: 999, cursor: 'pointer', fontSize: '0.8rem',
                  border: `1px solid ${C.cyan}`, background: C.layer, color: C.text }}>
                Retry
              </motion.button>
            </div>
          </Note>
        </Swap>
      )}
    </Panel>
  );
}

const SUMMARY_MODELS = [
  { name: 'Gradient descent', need: 'Essential', color: C.magenta, why: 'Variance ratios elongate the loss bowl; steps zigzag or diverge.' },
  { name: 'Ridge / Lasso', need: 'Essential', color: C.magenta, why: 'Penalty sums coefficient squares; unscaled features escape shrinkage unfairly.' },
  { name: 'KNN / SVM / PCA', need: 'Essential', color: C.magenta, why: 'Distances and variance axes read raw magnitude; big units dominate.' },
  { name: 'Plain OLS', need: 'Optional', color: C.amber, why: 'Predictions invariant; scale only to compare per-sigma coefficients.' },
  { name: 'Trees / forests', need: 'Not needed', color: C.emerald, why: 'Splits use order and thresholds, invariant to monotone rescaling.' },
];

export function T53Summary() {
  const [sel, setSel] = useState(0);
  const m = SUMMARY_MODELS[sel];
  return (
    <Panel tag="5.3 · Summary" title="Who Needs Scaling? Tap a Model"
      intro="The whole topic in one board: magnitude-readers need scaling, order-readers do not.">
      <BtnRow options={SUMMARY_MODELS.map((s, i) => ({ v: i, label: s.name }))} value={sel} onPick={setSel} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 8, marginBottom: 4 }}>
        {[
          { t: 'StandardScaler', d: 'z = (x − mu)/sigma · default choice', c: C.cyan },
          { t: 'MinMaxScaler', d: '[0, 1] bounds · outlier-fragile', c: C.amber },
          { t: 'RobustScaler', d: '(x − median)/IQR · outlier-calm', c: C.emerald },
        ].map((s) => (
          <div key={s.t} style={{ background: C.layer, border: `1px solid ${C.border}`, borderTop: `3px solid ${s.c}`,
            borderRadius: 8, padding: '0.7rem 0.8rem' }}>
            <div style={{ fontWeight: 600, fontSize: '0.85rem' }}>{s.t}</div>
            <div style={{ fontSize: '0.78rem', color: C.sub, marginTop: 2 }}>{s.d}</div>
          </div>
        ))}
      </div>
      <Swap k={sel}>
        <Note color={m.color}>
          <strong style={{ color: C.text }}>{m.name}: {m.need}.</strong> {m.why}
          {' '}And for every scaler: fit on train only, transform test with train statistics.
        </Note>
      </Swap>
    </Panel>
  );
}
