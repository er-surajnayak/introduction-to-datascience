'use client';

/**
 * Topic51Visuals — small teaching interactives for Topic 5.1
 * (Linear Regression Theory & Loss).
 * Design principle (Digital Interactive Notes): every animation shows
 * cause → effect — residual squares grow/shrink as the line rotates,
 * a marker slides in the loss bowl, gradient descent descends (or
 * diverges), an outlier bends the fit. No decoration; every number
 * shown is computed live from the plotted data:
 * hours x = [1..5], marks y = [52, 55, 61, 64, 70], OLS ŷ = 46.9 + 4.5x.
 */
import React, { useId, useState } from 'react';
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

/* ---------- data + math (everything computed live from these) ---------- */

const X = [1, 2, 3, 4, 5];                       // study hours
const Y = [52, 55, 61, 64, 70];                  // marks
const Y_OUT = [52, 55, 61, 64, 95];              // last student becomes an outlier
const B0 = 46.9, B1 = 4.5;                       // OLS solution for X, Y

const mean = (a: number[]) => a.reduce((s, v) => s + v, 0) / a.length;
const f1 = (v: number) => v.toFixed(1);
const f2 = (v: number) => v.toFixed(2);
const f3 = (v: number) => v.toFixed(3);
const sgn = (v: number, d = 1) => `${v > 0 ? '+' : ''}${v.toFixed(d)}`;

function ols(ys: number[]): { b0: number; b1: number } {
  const xb = mean(X), yb = mean(ys);
  const b1 = X.reduce((s, x, i) => s + (x - xb) * (ys[i] - yb), 0)
    / X.reduce((s, x) => s + (x - xb) ** 2, 0);
  return { b0: yb - b1 * xb, b1 };
}

function metrics(b0: number, b1: number, ys: number[] = Y) {
  const preds = X.map((x) => b0 + b1 * x);
  const res = ys.map((y, i) => y - preds[i]);
  const sse = res.reduce((s, e) => s + e * e, 0);
  const sst = ys.reduce((s, y) => s + (y - mean(ys)) ** 2, 0);
  return {
    preds, res, sse, sst,
    mse: sse / ys.length,
    rmse: Math.sqrt(sse / ys.length),
    mae: mean(res.map((e) => Math.abs(e))),
    r2: sst === 0 ? 0 : 1 - sse / sst,
  };
}

function corr(a: number[], b: number[]): number {
  const ma = mean(a), mb = mean(b);
  const num = a.reduce((s, v, i) => s + (v - ma) * (b[i] - mb), 0);
  const den = Math.sqrt(
    a.reduce((s, v) => s + (v - ma) ** 2, 0) * b.reduce((s, v) => s + (v - mb) ** 2, 0),
  );
  return den === 0 ? 0 : num / den;
}

/* ---------- scatter with a morphing line, residuals, error squares ---------- */

interface ScatterProps {
  b0: number; b1: number; ys?: number[];
  xmin?: number; xmax?: number; ymin?: number; ymax?: number;
  residuals?: boolean; squares?: boolean; highlight?: number;
  optimum?: boolean; optimumLabel?: string;
  danger?: boolean;                       // shade outside observed x ∈ [1, 5]
  xTicks?: number[]; xTickLabels?: string[]; xLabel?: string;
  extraPoint?: { x: number; y: number };
  aria: string;
}

function Scatter({
  b0, b1, ys = Y, xmin = 0, xmax = 6, ymin = 40, ymax = 80,
  residuals = false, squares = false, highlight = -1,
  optimum = false, optimumLabel = 'OLS optimum ŷ = 46.9 + 4.5x',
  danger = false, xTicks, xTickLabels, xLabel = 'study hours x →',
  extraPoint, aria,
}: ScatterProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const W = 560, H = 270, padL = 42, padR = 16, padT = 18, padB = 36;
  const sx = (v: number) => padL + ((v - xmin) / (xmax - xmin)) * (W - padL - padR);
  const sy = (v: number) => H - padB - ((v - ymin) / (ymax - ymin)) * (H - padT - padB);
  const yPx = (H - padT - padB) / (ymax - ymin); // pixels per mark
  const ticks = xTicks ?? Array.from({ length: Math.floor(xmax - xmin) + 1 }, (_, i) => xmin + i);
  const yTicks = Array.from({ length: 5 }, (_, i) => ymin + (i * (ymax - ymin)) / 4);
  const preds = X.map((x) => b0 + b1 * x);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={aria}
      style={{ width: '100%', display: 'block', background: C.layer, border: `1px solid ${C.border}`, borderRadius: 8 }}>
      <defs>
        <clipPath id={`clip-${uid}`}>
          <rect x={padL} y={padT} width={W - padL - padR} height={H - padT - padB} />
        </clipPath>
      </defs>
      {danger && (
        <g>
          <rect x={sx(xmin)} y={padT} width={Math.max(0, sx(1) - sx(xmin))} height={H - padT - padB} fill={C.magenta} opacity={0.13} />
          <rect x={sx(5)} y={padT} width={Math.max(0, sx(xmax) - sx(5))} height={H - padT - padB} fill={C.magenta} opacity={0.13} />
          <rect x={sx(1)} y={padT} width={sx(5) - sx(1)} height={H - padT - padB} fill={C.emerald} opacity={0.08} />
          <text x={(sx(1) + sx(5)) / 2} y={padT + 14} fill={C.emerald} fontSize={11} textAnchor="middle">observed 1–5 h</text>
          <text x={(sx(5) + sx(xmax)) / 2} y={padT + 14} fill={C.magenta} fontSize={11} textAnchor="middle">extrapolation zone</text>
        </g>
      )}
      {yTicks.map((v) => (
        <g key={v}>
          <line x1={padL} y1={sy(v)} x2={W - padR} y2={sy(v)} stroke={C.border} strokeDasharray="3 4" opacity={0.6} />
          <text x={padL - 6} y={sy(v) + 4} fill={C.muted} fontSize={10} textAnchor="end" fontFamily={C.mono}>{Math.round(v)}</text>
        </g>
      ))}
      {ticks.map((v, i) => (
        <text key={`${v}-${i}`} x={sx(v)} y={H - padB + 16} fill={C.muted} fontSize={10} textAnchor="middle" fontFamily={C.mono}>
          {xTickLabels ? xTickLabels[i] : v}
        </text>
      ))}
      <text x={(padL + W - padR) / 2} y={H - 4} fill={C.muted} fontSize={10.5} textAnchor="middle">{xLabel}</text>
      <text x={12} y={Math.max(11, padT - 6)} fill={C.muted} fontSize={10.5}>marks y ↑</text>
      <g clipPath={`url(#clip-${uid})`}>
        {squares && ys.map((y, i) => {
          const side = Math.abs(y - preds[i]) * yPx;
          const left = X[i] <= 3 ? sx(X[i]) : sx(X[i]) - side;
          return (
            <motion.rect key={`sq-${i}`} initial={false}
              animate={{ x: left, y: Math.min(sy(y), sy(preds[i])), width: side, height: side }}
              transition={spring} fill={C.amber} opacity={0.28} stroke={C.amber} strokeWidth={1} />
          );
        })}
        {optimum && (
          <line x1={sx(xmin)} y1={sy(B0 + B1 * xmin)} x2={sx(xmax)} y2={sy(B0 + B1 * xmax)}
            stroke={C.emerald} strokeWidth={2} strokeDasharray="6 4" opacity={0.85} />
        )}
        <motion.line initial={false}
          animate={{ x1: sx(xmin), y1: sy(b0 + b1 * xmin), x2: sx(xmax), y2: sy(b0 + b1 * xmax) }}
          transition={spring} stroke={C.cyan} strokeWidth={3} strokeLinecap="round" />
        {residuals && ys.map((y, i) => (
          <motion.line key={`res-${i}`} initial={false}
            animate={{ x1: sx(X[i]), y1: sy(y), x2: sx(X[i]), y2: sy(preds[i]) }}
            transition={spring}
            stroke={y - preds[i] >= 0 ? C.emerald : C.magenta}
            strokeWidth={i === highlight ? 4 : 2.2} strokeDasharray="4 3" opacity={0.9} />
        ))}
        {extraPoint && (
          <motion.circle initial={false} animate={{ cx: sx(extraPoint.x), cy: sy(extraPoint.y) }}
            transition={spring} r={8} fill={C.amber} stroke="#fff" strokeWidth={2} />
        )}
        {ys.map((y, i) => (
          <motion.circle key={`pt-${i}`} initial={false}
            animate={{ cx: sx(X[i]), cy: sy(y), r: i === highlight ? 9 : 6.5 }}
            transition={spring} fill={i === highlight ? C.amber : C.teal}
            stroke="#fff" strokeWidth={1.5} opacity={highlight >= 0 && i !== highlight ? 0.55 : 1} />
        ))}
      </g>
      {optimum && (
        <text x={W - padR - 8} y={Math.max(12, Math.min(padT - 6, sy(B0 + B1 * xmax) - 10))}
          fill={C.emerald} fontSize={10} textAnchor="end" fontFamily={C.mono}>{optimumLabel}</text>
      )}
    </svg>
  );
}

/* ================= Early: residuals + slope units ================= */

export function T51Early1() {
  const [idx, setIdx] = useState(1);
  const m = metrics(B0, B1);
  const e = m.res[idx];
  return (
    <Panel tag="5.1 · Residuals" title="Residual Sign Explorer: Above or Below the Line?"
      intro="The OLS line ŷ = 46.9 + 4.5x is fixed. Pick a student — the dashed segment is their residual e = y − ŷ, and its sign tells the story.">
      <BtnRow options={X.map((x, i) => ({ v: i, label: `Student ${i + 1} · ${x} h` }))} value={idx} onPick={setIdx} />
      <Scatter b0={B0} b1={B1} residuals highlight={idx} aria="Scatter of marks versus hours with residual segments" />
      <Legend items={[
        { color: C.cyan, label: 'ŷ = 46.9 + 4.5x' },
        { color: C.emerald, label: 'e > 0: beat the line' },
        { color: C.magenta, label: 'e < 0: line over-promised' },
      ]} />
      <div style={{ marginTop: 10, fontFamily: C.mono, fontSize: '0.88rem' }}>
        x = {X[idx]} h · y = {Y[idx]} · ŷ = {f1(m.preds[idx])} · e = {Y[idx]} − {f1(m.preds[idx])} = <strong style={{ color: e >= 0 ? C.emerald : C.magenta }}>{sgn(e)}</strong>
      </div>
      <Swap k={idx}>
        <Note color={e >= 0 ? C.emerald : C.magenta}>
          {e >= 0
            ? `Positive residual: this student scored ${f1(Math.abs(e))} marks above prediction. The line under-predicts here.`
            : `Negative residual: this student scored ${f1(Math.abs(e))} marks below prediction. The line over-predicts here.`}
          {' '}All five residuals [{m.res.map((v) => sgn(v)).join(', ')}] sum to {f1(m.res.reduce((s, v) => s + v, 0))} — always true for OLS with an intercept.
        </Note>
      </Swap>
    </Panel>
  );
}

export function T51Early2() {
  const [unit, setUnit] = useState<'hours' | 'minutes'>('hours');
  const minutes = unit === 'minutes';
  const slope = minutes ? B1 / 60 : B1;
  const r = corr(X, Y);
  return (
    <Panel tag="5.1 · Slope units" title="Hours → Minutes: Slope Shrinks, Correlation Does Not"
      intro="Same five students, same line — only the x-unit changes. Watch which number moves and which refuses to.">
      <BtnRow options={[
        { v: 'hours' as const, label: 'x in hours' },
        { v: 'minutes' as const, label: 'x in minutes (×60)' },
      ]} value={unit} onPick={setUnit} />
      <Scatter b0={B0} b1={B1} aria="Same regression line with hours or minutes axis"
        xTicks={[0, 1, 2, 3, 4, 5, 6]}
        xTickLabels={minutes ? ['0', '60', '120', '180', '240', '300', '360'] : ['0', '1', '2', '3', '4', '5', '6']}
        xLabel={minutes ? 'study minutes x →' : 'study hours x →'} />
      <div style={{ marginTop: 10 }}>
        <Bar label={`Slope β1 (marks per ${minutes ? 'minute' : 'hour'})`} pct={(slope / B1) * 100}
          color={C.amber} display={minutes ? slope.toFixed(3) : f1(slope)} />
        <Bar label="Correlation r (dimensionless)" pct={r * 100} color={C.teal} display={f3(r)} />
      </div>
      <Swap k={unit}>
        <Note color={minutes ? C.amber : C.cyan}>
          <span style={{ fontFamily: C.mono }}>ŷ = 46.9 + {minutes ? '0.075 × minutes' : '4.5 × hours'}</span>
          {minutes
            ? ' — slope divided by 60 because each unit is now 60× smaller. Predictions identical, r identical: slope carries units, correlation does not.'
            : ' — 4.5 marks per extra hour. Now switch units and see the slope number collapse while the relationship stays put.'}
        </Note>
      </Swap>
    </Panel>
  );
}

/* ================= Mid: loss bowl + R² ================= */

export function T51Mid1() {
  const [b1, setB1] = useState(2.5);
  const b0 = mean(Y) - b1 * mean(X); // keep the line through (x̄, ȳ): pure rotation
  const m = metrics(b0, b1);
  const grad = 20 * (b1 - B1);       // dSSE/dβ1 along this slice: SSE = 2.70 + 10(β1 − 4.5)²
  const W = 560, H = 240, padL = 46, padR = 16, padT = 18, padB = 36;
  const sx = (v: number) => padL + ((v - 1) / 7) * (W - padL - padR);
  const sy = (v: number) => H - padB - (v / 140) * (H - padT - padB);
  const bowl = Array.from({ length: 71 }, (_, i) => {
    const s = 1 + (i * 7) / 70;
    return `${i === 0 ? 'M' : 'L'}${sx(s).toFixed(1)},${sy(metrics(mean(Y) - s * mean(X), s).sse).toFixed(1)}`;
  }).join(' ');
  const atOpt = Math.abs(b1 - B1) < 0.05;
  return (
    <Panel tag="5.1 · Loss bowl" title="The Loss Bowl: SSE vs Slope Is One Parabola"
      intro="Rotate the line about the means point (3, 60.4). Every slope has an SSE; together they trace a convex bowl with exactly one bottom.">
      <SliderRow label="Slope β1 (marks/hour)" value={b1} min={1} max={8} step={0.1} onChange={setB1} fmt={(v) => f1(v)} />
      <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', alignItems: 'flex-start' }}>
        <div style={{ flex: '1.4 1 320px', minWidth: 300 }}>
          <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Parabola of SSE against slope with a sliding marker"
            style={{ width: '100%', display: 'block', background: C.layer, border: `1px solid ${C.border}`, borderRadius: 8 }}>
            {[0, 35, 70, 105, 140].map((v) => (
              <g key={v}>
                <line x1={padL} y1={sy(v)} x2={W - padR} y2={sy(v)} stroke={C.border} strokeDasharray="3 4" opacity={0.6} />
                <text x={padL - 6} y={sy(v) + 4} fill={C.muted} fontSize={10} textAnchor="end" fontFamily={C.mono}>{v}</text>
              </g>
            ))}
            <line x1={sx(B1)} y1={padT} x2={sx(B1)} y2={H - padB} stroke={C.emerald} strokeDasharray="5 4" opacity={0.8} />
            <text x={sx(B1)} y={padT + 2} fill={C.emerald} fontSize={10.5} textAnchor="middle" fontFamily={C.mono}>β1 = 4.5</text>
            <path d={bowl} fill="none" stroke={C.magenta} strokeWidth={3} strokeLinecap="round" />
            <motion.line initial={false} transition={spring} stroke={C.amber} strokeWidth={2.5} strokeLinecap="round"
              animate={{
                x1: sx(b1 - 0.45), y1: sy(Math.max(0, m.sse - grad * 0.45)),
                x2: sx(b1 + 0.45), y2: sy(Math.max(0, m.sse + grad * 0.45)),
              }} />
            <motion.circle initial={false} animate={{ cx: sx(b1), cy: sy(m.sse) }} transition={spring}
              r={8} fill={atOpt ? C.emerald : C.amber} stroke="#fff" strokeWidth={2} />
            <text x={(padL + W - padR) / 2} y={H - 4} fill={C.muted} fontSize={10.5} textAnchor="middle">slope β1 →</text>
            <text x={12} y={padT + 2} fill={C.muted} fontSize={10.5}>SSE ↑</text>
          </svg>
        </div>
        <div style={{ flex: '1 1 260px', minWidth: 250 }}>
          <Scatter b0={b0} b1={b1} residuals optimum aria="Line rotating about the means point" />
        </div>
      </div>
      <div style={{ marginTop: 10, fontFamily: C.mono, fontSize: '0.88rem' }}>
        β1 = {f1(b1)} · β0 = {f1(b0)} · SSE = {f2(m.sse)} · gradient dSSE/dβ1 = <strong style={{ color: atOpt ? C.emerald : C.amber }}>{sgn(grad, 0)}</strong>
      </div>
      <Note color={atOpt ? C.emerald : C.amber}>
        {atOpt
          ? 'Bottom of the bowl: SSE = 2.70, gradient = 0. This is OLS — no slope does better, and there is no second dip to get trapped in.'
          : grad < 0
            ? 'Gradient is negative: SSE is still falling as β1 rises, so steepen the line (move right, downhill).'
            : 'Gradient is positive: SSE rises as β1 rises, so flatten the line (move left, downhill).'}
        {' '}The amber segment is the tangent — its tilt is the gradient sign.
      </Note>
    </Panel>
  );
}

export function T51Mid2() {
  const [mode, setMode] = useState<'mean' | 'ols'>('mean');
  const b0 = mode === 'mean' ? mean(Y) : B0;
  const b1 = mode === 'mean' ? 0 : B1;
  const m = metrics(b0, b1);
  return (
    <Panel tag="5.1 · R²" title="R²: Variance Explained vs Predicting the Mean"
      intro="Baseline: predict ȳ = 60.4 for everyone. OLS must beat that. The bars split total variance SST into explained and leftover.">
      <BtnRow options={[
        { v: 'mean' as const, label: 'Mean-only ŷ = 60.4' },
        { v: 'ols' as const, label: 'OLS ŷ = 46.9 + 4.5x' },
      ]} value={mode} onPick={setMode} />
      <Scatter b0={b0} b1={b1} residuals aria="Mean-only line versus OLS line" />
      <div style={{ marginTop: 10 }}>
        <Bar label="SST — total variance Σ(y − ȳ)²" pct={100} color={C.muted} display={f1(m.sst)} />
        <Bar label="Explained (SST − SSE)" pct={((m.sst - m.sse) / m.sst) * 100} color={C.emerald} display={f1(m.sst - m.sse)} />
        <Bar label="Leftover SSE" pct={(m.sse / m.sst) * 100} color={C.magenta} display={f2(m.sse)} />
        <Bar label="R² = 1 − SSE/SST" pct={m.r2 * 100} color={C.cyan} display={m.r2.toFixed(4)} />
      </div>
      <Swap k={mode}>
        <Note color={mode === 'ols' ? C.emerald : C.amber}>
          {mode === 'mean'
            ? 'Flat line: SSE = SST = 205.2, so R² = 0 by definition. This is the bar every regression must clear.'
            : 'OLS leaves SSE = 2.70 of 205.2 unexplained: R² = 0.9868. Impressive — but in-sample, and silent on causation.'}
        </Note>
      </Swap>
    </Panel>
  );
}

/* ================= Main lab: tune both parameters ================= */

export function T51MainLab() {
  const [b0, setB0] = useState(44);
  const [b1, setB1] = useState(5.5);
  const m = metrics(b0, b1);
  const atOpt = m.sse <= 2.75;
  return (
    <Panel tag="5.1 · Main lab" title="Regression Lab: Rotate and Shift Until the Squares Shrink"
      intro="Each amber square has side |e|, so its area is e². Tune intercept and slope — SSE is the total amber area. The dashed line is the OLS optimum.">
      <SliderRow label="Intercept β0 (marks)" value={b0} min={42} max={54} step={0.1} onChange={setB0} fmt={(v) => f1(v)} />
      <SliderRow label="Slope β1 (marks/hour)" value={b1} min={2} max={7} step={0.1} onChange={setB1} fmt={(v) => f1(v)} />
      <BtnRow options={[
        { v: 'reset', label: 'Reset guess (44, 5.5)' },
        { v: 'opt', label: 'Jump to OLS optimum' },
      ]} value="" onPick={(v) => { if (v === 'opt') { setB0(B0); setB1(B1); } else { setB0(44); setB1(5.5); } }} />
      <Scatter b0={b0} b1={b1} residuals squares optimum aria="Tunable line with residual segments and error squares" />
      <Legend items={[
        { color: C.cyan, label: `your line ŷ = ${f1(b0)} + ${f1(b1)}x` },
        { color: C.emerald, label: 'OLS optimum (dashed)' },
        { color: C.amber, label: 'error squares, area = e²' },
      ]} />
      <div style={{ marginTop: 10 }}>
        <Bar label="SSE = Σe² (optimum 2.70)" pct={(m.sse / 16) * 100} color={atOpt ? C.emerald : C.amber} display={f2(m.sse)} />
        <Bar label="RMSE (marks)" pct={(m.rmse / 1.8) * 100} color={C.teal} display={f3(m.rmse)} />
        <Bar label="MAE (marks)" pct={(m.mae / 1.8) * 100} color={C.magenta} display={f2(m.mae)} />
      </div>
      <Note color={atOpt ? C.emerald : C.cyan}>
        {atOpt
          ? 'You are at the bottom of the bowl: SSE = 2.70, RMSE = 0.735, MAE = 0.72. Every other line has more amber area — that is the whole OLS claim.'
          : `SSE = ${f2(m.sse)} vs the optimum 2.70. Big squares dominate: fix the largest miss first, exactly as squared loss forces OLS to do.`}
      </Note>
    </Panel>
  );
}

/* ================= Mid: gradient descent + outlier ================= */

function gdStates(lr: number, steps: number) {
  let b0 = 0, b1 = 0, diverged = false;
  const states = [{ b0, b1, mse: metrics(0, 0).mse }];
  for (let i = 0; i < steps; i++) {
    const err = X.map((x, j) => (b0 + b1 * x) - Y[j]); // ŷ − y
    b0 -= lr * 2 * mean(err);
    b1 -= lr * 2 * mean(err.map((e, j) => e * X[j]));
    const mse = metrics(b0, b1).mse;
    states.push({ b0, b1, mse });
    if (!Number.isFinite(mse) || mse > 20000) { diverged = true; break; }
  }
  return { states, diverged };
}

export function T51Mid3() {
  const [lr, setLr] = useState(0.05);
  const [step, setStep] = useState(0);
  const { states, diverged } = gdStates(lr, step);
  const cur = states[states.length - 1];
  const done = cur.mse <= 0.545 && !diverged;
  const W = 560, H = 180, padL = 52, padR = 16, padT = 16, padB = 32;
  const xMax = Math.max(100, step);
  const tx = (i: number) => padL + (i / xMax) * (W - padL - padR);
  const ty = (mse: number) => {
    const lo = -0.5, hi = 4.3; // log10(MSE) range
    const v = Math.max(lo, Math.min(hi, Math.log10(Math.max(mse, 1e-9))));
    return H - padB - ((v - lo) / (hi - lo)) * (H - padT - padB);
  };
  const trace = states.map((s, i) => `${i === 0 ? 'M' : 'L'}${tx(i).toFixed(1)},${ty(s.mse).toFixed(1)}`).join(' ');
  const fmt = (v: number) => (Math.abs(v) > 999 ? v.toExponential(2) : v.toFixed(2));
  return (
    <Panel tag="5.1 · Gradient descent" title="Gradient Descent Stepper: Descend the Bowl, or Diverge"
      intro="Start at β0 = β1 = 0 (predicting 0 marks). Each step moves against the MSE gradient. Pick a learning rate, then step.">
      <BtnRow options={[
        { v: 0.01, label: 'lr = 0.01 (cautious)' },
        { v: 0.05, label: 'lr = 0.05 (converges)' },
        { v: 0.1, label: 'lr = 0.1 (too big)' },
      ]} value={lr} onPick={(v) => { setLr(v); setStep(0); }} />
      <BtnRow options={[
        { v: 1, label: 'Step +1' }, { v: 10, label: 'Step +10' },
        { v: 50, label: 'Step +50' }, { v: 0, label: 'Reset' },
      ]} value={-1} onPick={(v) => setStep((s) => (v === 0 ? 0 : Math.min(500, s + v)))} />
      <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', alignItems: 'flex-start' }}>
        <div style={{ flex: '1 1 280px', minWidth: 260 }}>
          <Scatter b0={Math.max(-60, Math.min(140, cur.b0))} b1={Math.max(-25, Math.min(35, cur.b1))}
            optimum aria="Line moving during gradient descent" />
        </div>
        <div style={{ flex: '1.2 1 300px', minWidth: 280 }}>
          <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Loss trace over gradient descent steps"
            style={{ width: '100%', display: 'block', background: C.layer, border: `1px solid ${C.border}`, borderRadius: 8 }}>
            <line x1={padL} y1={ty(0.54)} x2={W - padR} y2={ty(0.54)} stroke={C.emerald} strokeDasharray="5 4" opacity={0.8} />
            <text x={W - padR - 4} y={ty(0.54) - 6} fill={C.emerald} fontSize={10.5} textAnchor="end" fontFamily={C.mono}>OLS MSE = 0.54</text>
            {[0.54, 10, 100, 1000].map((v) => (
              <text key={v} x={padL - 6} y={ty(v) + 4} fill={C.muted} fontSize={10} textAnchor="end" fontFamily={C.mono}>{v}</text>
            ))}
            <motion.path initial={false} animate={{ d: trace }} transition={spring} fill="none"
              stroke={diverged ? C.magenta : C.cyan} strokeWidth={2.8} strokeLinejoin="round" strokeLinecap="round" />
            <motion.circle initial={false} animate={{ cx: tx(states.length - 1), cy: ty(cur.mse) }} transition={spring}
              r={7} fill={diverged ? C.magenta : done ? C.emerald : C.amber} stroke="#fff" strokeWidth={2} />
            <text x={(padL + W - padR) / 2} y={H - 4} fill={C.muted} fontSize={10.5} textAnchor="middle">step →</text>
            <text x={12} y={padT + 2} fill={C.muted} fontSize={10.5}>MSE (log) ↑</text>
          </svg>
        </div>
      </div>
      <div style={{ marginTop: 10, fontFamily: C.mono, fontSize: '0.88rem' }}>
        step {states.length - 1} · β0 = {fmt(cur.b0)} · β1 = {fmt(cur.b1)} · MSE = {fmt(cur.mse)}
      </div>
      <Note color={diverged ? C.magenta : done ? C.emerald : C.cyan}>
        {diverged
          ? 'Diverged: lr = 0.1 overshoots the bowl bottom on this raw scale and each step lands farther away. Same bowl, bad step size — shrink lr or standardise x.'
          : done
            ? 'Converged to the OLS neighbourhood (46.9, 4.5), MSE ≈ 0.54 — gradient descent and the closed form agree, as convexity promises.'
            : step === 0
              ? 'MSE starts at 3689.2 (predicting 0 marks). Step forward and watch the trace fall toward the OLS floor.'
              : lr === 0.01
                ? 'Falling, but slowly: cautious steps need many iterations. lr = 0.05 reaches the floor far sooner.'
                : 'Falling steadily toward MSE = 0.54. Keep stepping — around 500 steps β ≈ (46.8916, 4.5023).'}
      </Note>
    </Panel>
  );
}

export function T51Mid4() {
  const [outlier, setOutlier] = useState(false);
  const ys = outlier ? Y_OUT : Y;
  const fit = ols(ys);
  const m = metrics(fit.b0, fit.b1, ys);
  const clean = metrics(B0, B1);
  return (
    <Panel tag="5.1 · Outliers" title="MSE vs MAE: One Outlier Bends the Whole Line"
      intro="Toggle the last student from 70 to 95 marks and refit. Squared loss must chase that point — watch slope, MSE, and MAE react.">
      <BtnRow options={[
        { v: 0, label: 'Clean data (…, 70)' },
        { v: 1, label: 'Outlier (…, 95)' },
      ]} value={outlier ? 1 : 0} onPick={(v) => setOutlier(v === 1)} />
      <Scatter b0={fit.b0} b1={fit.b1} ys={ys} residuals ymax={102}
        optimum={outlier} optimumLabel="clean-data OLS (dashed)"
        aria="Regression line with and without an outlier point" />
      <Legend items={[
        { color: C.cyan, label: `fit ŷ = ${f1(fit.b0)} + ${f1(fit.b1)}x` },
        ...(outlier ? [{ color: C.emerald, label: 'clean OLS ŷ = 46.9 + 4.5x' }] : []),
      ]} />
      <div style={{ marginTop: 10 }}>
        <Bar label={`MSE (clean ${f2(clean.mse)})`} pct={(m.mse / 60) * 100} color={C.magenta} display={f2(m.mse)} />
        <Bar label={`MAE (clean ${f2(clean.mae)})`} pct={(m.mae / 7) * 100} color={C.amber} display={f2(m.mae)} />
        <Bar label="Slope β1 (marks/hour)" pct={(fit.b1 / 10) * 100} color={C.cyan} display={f1(fit.b1)} />
      </div>
      <Swap k={outlier ? 'o' : 'c'}>
        <Note color={outlier ? C.magenta : C.emerald}>
          {outlier
            ? 'Slope doubles 4.5 → 9.5, intercept drops to 36.9. MSE explodes ≈105× (0.54 → 56.54) while MAE rises 9× (0.72 → 6.48): squaring amplifies the one big miss, so OLS rotates to appease it.'
            : 'Clean fit: β = (46.9, 4.5), MSE = 0.54, MAE = 0.72 — RMSE and MAE nearly agree, the signature of even, small errors.'}
        </Note>
      </Swap>
    </Panel>
  );
}

/* ================= Post-code: extrapolation ================= */

export function T51PostCode() {
  const [px, setPx] = useState(3);
  const pred = B0 + B1 * px;
  const zone = px < 1 ? 'below' : px <= 5 ? 'inside' : 'outside';
  return (
    <Panel tag="5.1 · Extrapolation" title="Extrapolation Danger Zone: Where the Line Stops Meaning Anything"
      intro="Your fitted model will happily predict at any x. Slide the prediction point and watch it leave the evidence behind.">
      <SliderRow label="Predict at x (hours)" value={px} min={0} max={12} step={0.5} onChange={setPx} fmt={(v) => `${f1(v)} h`} />
      <Scatter b0={B0} b1={B1} danger xmax={12.5} ymax={112}
        xTicks={[0, 1, 3, 5, 7, 9, 11]} extraPoint={{ x: px, y: pred }}
        aria="Prediction point moving beyond the observed hours range" />
      <div style={{ marginTop: 10 }}>
        <Bar label={`ŷ = 46.9 + 4.5 × ${f1(px)} (marks, max possible 100)`} pct={pred}
          color={pred > 100 ? C.magenta : zone === 'inside' ? C.emerald : C.amber} display={f1(pred)} />
      </div>
      <Note color={pred > 100 ? C.magenta : zone === 'inside' ? C.emerald : C.amber}>
        {zone === 'inside' && `x = ${f1(px)} h is inside the observed 1–5 h: ŷ = ${f1(pred)} interpolates between real students. This is the line doing its job.`}
        {zone === 'below' && `x = ${f1(px)} h is below every observed student — even the intercept (46.9 at x = 0) is a mild extrapolation, not a measurement.`}
        {zone === 'outside' && pred <= 100 && `x = ${f1(px)} h extrapolates past the data: ŷ = ${f1(pred)} assumes +4.5 marks/hour forever, with zero evidence. Treat as speculation.`}
        {pred > 100 && `ŷ = ${f1(pred)} marks is impossible — the line has left reality. Real returns saturate; the straight line never got the memo.`}
      </Note>
    </Panel>
  );
}

/* ================= Capstone + summary ================= */

export function T51Capstone() {
  const [b0, setB0] = useState(44);
  const [b1, setB1] = useState(5.5);
  const [attempts, setAttempts] = useState(0);
  const [checked, setChecked] = useState<number | null>(null);
  const [hint, setHint] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const m = metrics(b0, b1);
  const target = 3.5;
  const solved = checked !== null && checked <= target;
  const throughMeans = mean(Y) - b1 * mean(X);
  return (
    <Panel tag="5.1 · Capstone" title="Capstone Challenge: Beat SSE ≤ 3.50 by Hand"
      intro="No formulas allowed — tune the line by eye and by the squares. The optimum is 2.70; get within reach of it, then check.">
      <SliderRow label="Intercept β0 (marks)" value={b0} min={42} max={54} step={0.1} onChange={(v) => { setB0(v); setChecked(null); }} fmt={(v) => f1(v)} />
      <SliderRow label="Slope β1 (marks/hour)" value={b1} min={2} max={7} step={0.1} onChange={(v) => { setB1(v); setChecked(null); }} fmt={(v) => f1(v)} />
      <Scatter b0={b0} b1={b1} residuals squares optimum={revealed || solved}
        aria="Capstone line tuning challenge with error squares" />
      <div style={{ marginTop: 10 }}>
        <Bar label={`Your SSE (target ≤ ${target.toFixed(2)}, optimum 2.70)`} pct={(m.sse / 16) * 100}
          color={m.sse <= target ? C.emerald : C.amber} display={f2(m.sse)} />
      </div>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: '0.4rem' }}>
        <motion.button whileTap={{ scale: 0.96 }} onClick={() => { setAttempts((a) => a + 1); setChecked(m.sse); }}
          style={{ padding: '7px 16px', borderRadius: 999, cursor: 'pointer', fontSize: '0.85rem', fontWeight: 700,
            border: `1px solid ${C.cyan}`, background: C.cyan, color: '#0b1220' }}>
          Check my line
        </motion.button>
        <motion.button whileTap={{ scale: 0.96 }} onClick={() => setHint((h) => !h)} aria-pressed={hint}
          style={{ padding: '7px 16px', borderRadius: 999, cursor: 'pointer', fontSize: '0.85rem',
            border: `1px solid ${C.border}`, background: C.layer, color: C.text }}>
          {hint ? 'Hide hint' : 'Hint'}
        </motion.button>
        <motion.button whileTap={{ scale: 0.96 }} onClick={() => { setB0(B0); setB1(B1); setRevealed(true); }}
          style={{ padding: '7px 16px', borderRadius: 999, cursor: 'pointer', fontSize: '0.85rem',
            border: `1px solid ${C.border}`, background: C.layer, color: C.text }}>
          Reveal OLS
        </motion.button>
      </div>
      {hint && (
        <Note color={C.amber}>
          Two moves only: (1) shift β0 so the line passes near the means point (3, 60.4) — for your slope that means β0 ≈ {f1(throughMeans)};
          (2) rotate β1 until the big squares balance on both ends. {b1 > 4.8 ? 'Your line is currently too steep.' : b1 < 4.2 ? 'Your line is currently too flat.' : 'Your slope is already in the right neighbourhood — fine-tune β0.'}
        </Note>
      )}
      {checked !== null && (
        <Swap k={`${attempts}-${solved}`}>
          <Note color={solved ? C.emerald : C.magenta}>
            {solved
              ? `Solved in ${attempts} check${attempts === 1 ? '' : 's'}: SSE = ${f2(checked)} ≤ 3.50. OLS (46.9, 4.5) sits at 2.70 — you just did by eye what Cov/Var does exactly.`
              : `Check ${attempts}: SSE = ${f2(checked)}, still above 3.50. Shrink the largest square first — squared loss cares about it most.`}
          </Note>
        </Swap>
      )}
      {revealed && !solved && (
        <Note color={C.cyan}>OLS optimum revealed: β0 = 46.9, β1 = 4.5, SSE = 2.70. Notice the residuals [+0.6, −0.9, +0.6, −0.9, +0.6] — balanced, summing to zero.</Note>
      )}
    </Panel>
  );
}

const SUMMARY_CARDS = [
  { title: 'Residual', body: 'e = y − ŷ. Sign = above/below the line; OLS residuals sum to 0.', formula: 'e_i = y_i − (β0 + β1x_i)' },
  { title: 'OLS solution', body: 'Slope from covariance over variance; line through (x̄, ȳ) = (3, 60.4).', formula: 'β1 = Cov(x,y)/Var(x) = 4.5 · β0 = ȳ − β1x̄ = 46.9' },
  { title: 'Loss + metrics', body: 'SSE = 2.70 · MSE = 0.54 marks² · RMSE = 0.735 · MAE = 0.72 marks.', formula: 'R² = 1 − SSE/SST = 0.9868' },
  { title: 'Convex bowl', body: 'One global minimum, gradient = 0 at OLS. Gradient descent walks there if lr is sane.', formula: 'β ← β − lr × gradient' },
  { title: 'Slope units', body: '4.5 marks/hour = 0.075 marks/minute. Correlation r = 0.993 never moves.', formula: 'β1 = r · s_y/s_x' },
  { title: 'Guard the edges', body: 'No extrapolation past x = 5; one outlier (70 → 95) doubles the slope to 9.5.', formula: 'predict inside [1, 5] h only' },
];

export function T51Summary() {
  const [done, setDone] = useState<number[]>([]);
  const toggle = (i: number) =>
    setDone((d) => (d.includes(i) ? d.filter((v) => v !== i) : [...d, i]));
  return (
    <Panel tag="5.1 · Summary" title="Summary Checklist: Six Ideas to Carry Into 5.2"
      intro="Tap each card as you can say it back without looking. All six checked means the loss-bowl picture is yours.">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10 }}>
        {SUMMARY_CARDS.map((card, i) => {
          const on = done.includes(i);
          return (
            <motion.button key={card.title} whileTap={{ scale: 0.98 }} onClick={() => toggle(i)}
              aria-pressed={on} aria-label={`${card.title}: ${on ? 'reviewed' : 'not reviewed yet'}`}
              animate={{ opacity: on ? 1 : 0.82 }}
              style={{ textAlign: 'left', cursor: 'pointer', borderRadius: 10, padding: '0.85rem 1rem',
                border: `1px solid ${on ? C.emerald : C.border}`,
                background: on ? C.layer2 : C.layer, color: C.text,
                transition: 'border-color .25s, background .25s' }}>
              <span style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontWeight: 700, fontSize: '0.9rem', marginBottom: 4 }}>
                {card.title}
                <span aria-hidden style={{ color: on ? C.emerald : C.muted, fontFamily: C.mono }}>{on ? '✓' : '○'}</span>
              </span>
              <span style={{ display: 'block', fontSize: '0.82rem', color: C.sub, lineHeight: 1.5, marginBottom: 6 }}>{card.body}</span>
              <span style={{ display: 'block', fontSize: '0.78rem', fontFamily: C.mono, color: C.cyan }}>{card.formula}</span>
            </motion.button>
          );
        })}
      </div>
      <div style={{ marginTop: 12 }}>
        <Bar label="Ideas reviewed" pct={(done.length / SUMMARY_CARDS.length) * 100}
          color={done.length === SUMMARY_CARDS.length ? C.emerald : C.cyan}
          display={`${done.length} / ${SUMMARY_CARDS.length}`} />
      </div>
      <Swap k={done.length === SUMMARY_CARDS.length ? 'all' : 'some'}>
        <Note color={done.length === SUMMARY_CARDS.length ? C.emerald : C.cyan}>
          {done.length === SUMMARY_CARDS.length
            ? 'All six locked in. Next, 5.2 keeps this exact bowl and adds dimensions: many predictors, matrix form β = (XᵀX)⁻¹Xᵀy.'
            : 'One line, one bowl, one optimum. Finish the checklist, then multiple regression is just this picture with more axes.'}
        </Note>
      </Swap>
    </Panel>
  );
}
