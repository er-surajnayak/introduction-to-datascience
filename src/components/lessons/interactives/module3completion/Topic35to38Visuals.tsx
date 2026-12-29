'use client';

/**
 * Topic35to38Visuals — small teaching interactives for Topics 3.5–3.8.
 * Design principle (Digital Interactive Notes): every animation shows
 * cause → effect — bars morph as sliders move, points travel between
 * quadrants, rejection regions fill, step flows advance. No decoration.
 */
import React, { useState } from 'react';
import { Tag } from '@carbon/react';
import { AnimatePresence, motion } from 'framer-motion';

/* ---------- shared helpers ---------- */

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

/** Bar whose width springs to the new value — the morph IS the lesson. */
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

/** Animated swap panel: old content slides out, new slides in. */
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

interface QuizItem { q: string; options: string[]; answer: number; why: string }
function Quiz({ items }: { items: QuizItem[] }) {
  const [picked, setPicked] = useState<Record<number, number>>({});
  const score = items.filter((it, i) => picked[i] === it.answer).length;
  return (
    <div>
      {items.map((it, i) => (
        <div key={i} style={{ background: C.layer, border: `1px solid ${C.border}`, borderRadius: 8, padding: '0.9rem', marginBottom: 10 }}>
          <div style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: 8 }}>{i + 1}. {it.q}</div>
          <BtnRow options={it.options.map((o, j) => ({ v: j, label: o }))} value={picked[i] ?? -1}
            onPick={(j) => setPicked((p) => ({ ...p, [i]: j }))} />
          <AnimatePresence initial={false}>
            {picked[i] !== undefined && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                style={{ overflow: 'hidden', fontSize: '0.85rem', color: picked[i] === it.answer ? C.emerald : C.amber }}>
                {picked[i] === it.answer ? '✓ Correct. ' : '✗ Not quite. '}{it.why}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
      <Bar label="Score" pct={(score / items.length) * 100} color={C.emerald} display={`${score} / ${items.length}`} />
    </div>
  );
}

function SummaryCards({ cards, formulas }: { cards: Array<{ head: string; body: string }>; formulas: string[] }) {
  const [sel, setSel] = useState(0);
  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 8, marginBottom: 10 }}>
        {cards.map((c, i) => (
          <motion.button key={c.head} layout onClick={() => setSel(i)} whileTap={{ scale: 0.97 }}
            style={{ textAlign: 'left', cursor: 'pointer', borderRadius: 8, padding: '0.8rem',
              border: `1px solid ${sel === i ? C.cyan : C.border}`, background: sel === i ? C.layer2 : C.layer, color: C.text,
              transition: 'border-color .25s, background .25s' }}>
            <div style={{ fontWeight: 700, fontSize: '0.85rem', color: sel === i ? C.cyan : C.text }}>{c.head}</div>
            <AnimatePresence initial={false}>
              {sel === i && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                  style={{ overflow: 'hidden', fontSize: '0.8rem', color: C.sub, lineHeight: 1.5, marginTop: 4 }}>{c.body}</motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        ))}
      </div>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        {formulas.map((f) => <Tag key={f} type="teal" size="md">{f}</Tag>)}
      </div>
    </div>
  );
}

/* math helpers */
const fact = (n: number): number => (n <= 1 ? 1 : n * fact(n - 1));
const comb = (n: number, k: number) => fact(n) / (fact(k) * fact(n - k));
const normPdf = (x: number, mu = 0, sd = 1) => Math.exp(-((x - mu) ** 2) / (2 * sd * sd)) / (sd * Math.sqrt(2 * Math.PI));
function normCdf(z: number): number { // Abramowitz–Stegun approximation
  const t = 1 / (1 + 0.2316419 * Math.abs(z));
  const p = 1 - normPdf(z) * t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
  return z >= 0 ? p : 1 - p;
}
const fmt = (v: number, d = 2) => v.toFixed(d);

/* ================= 3.5 Covariance ================= */

const HOURS = [2, 4, 6, 8, 10];
const MARKS = [45, 55, 65, 80, 90];
const MEAN_H = 6, MEAN_M = 67; // means of the worked example

export function T35Early1() {
  const [sel, setSel] = useState(4);
  const dx = HOURS[sel] - MEAN_H, dy = MARKS[sel] - MEAN_M, prod = dx * dy;
  const W = 320, H = 220, cx = W / 2, cy = H / 2;
  const px = (h: number) => cx + (h - MEAN_H) * 30;
  const py = (m: number) => cy - (m - MEAN_M) * 3.4;
  return (
    <Panel tag="3.5 · Warm-up" title="Deviation Signs: Why Products Add Up"
      intro="Pick a student. Watch the point travel: same-sign deviations give a positive product, opposite signs a negative one.">
      <BtnRow options={HOURS.map((h, i) => ({ v: i, label: `Student ${i + 1} (${h}h, ${MARKS[i]})` }))} value={sel} onPick={setSel} />
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', maxWidth: 420, display: 'block', margin: '0 auto', background: C.layer, border: `1px solid ${C.border}`, borderRadius: 8 }} role="img" aria-label="Deviation quadrant plot">
        <rect x={cx} y={0} width={cx} height={cy} fill={C.emerald} opacity={0.08} />
        <rect x={0} y={cy} width={cx} height={cy} fill={C.emerald} opacity={0.08} />
        <rect x={0} y={0} width={cx} height={cy} fill={C.magenta} opacity={0.07} />
        <rect x={cx} y={cy} width={cx} height={cy} fill={C.magenta} opacity={0.07} />
        <line x1={cx} y1={0} x2={cx} y2={H} stroke={C.border} /><line x1={0} y1={cy} x2={W} y2={cy} stroke={C.border} />
        <text x={cx + 8} y={16} fill={C.muted} fontSize={11}>(+, +) → +</text>
        <text x={8} y={H - 8} fill={C.muted} fontSize={11}>(−, −) → +</text>
        <text x={8} y={16} fill={C.muted} fontSize={11}>(−, +) → −</text>
        <text x={cx + 8} y={H - 8} fill={C.muted} fontSize={11}>(+, −) → −</text>
        {HOURS.map((h, i) => (
          <circle key={i} cx={px(h)} cy={py(MARKS[i])} r={4} fill={C.muted} opacity={0.55} />
        ))}
        <motion.line animate={{ x1: cx, y1: cy, x2: px(HOURS[sel]), y2: cy }} transition={spring} stroke={C.amber} strokeWidth={2} strokeDasharray="4 3" />
        <motion.line animate={{ x1: px(HOURS[sel]), y1: cy, x2: px(HOURS[sel]), y2: py(MARKS[sel]) }} transition={spring} stroke={C.teal} strokeWidth={2} strokeDasharray="4 3" />
        <motion.circle animate={{ cx: px(HOURS[sel]), cy: py(MARKS[sel]) }} transition={spring} r={8}
          fill={prod >= 0 ? C.emerald : C.magenta} stroke="#fff" strokeWidth={1.5} />
        <text x={cx + 4} y={cy - 6} fill={C.muted} fontSize={10}>means (6h, 67)</text>
      </svg>
      <Swap k={sel}>
        <Note color={prod >= 0 ? C.emerald : C.magenta}>
          <span style={{ fontFamily: C.mono }}>(x−x̄) = {dx > 0 ? '+' : ''}{dx}h, (y−ȳ) = {dy > 0 ? '+' : ''}{dy} marks → product = {prod > 0 ? '+' : ''}{prod}</span>.
          {prod > 0 ? ' Both deviations share a sign, so this student pushes covariance up.' : prod < 0 ? ' Signs disagree, so this student pulls covariance down.' : ' On a mean line: contributes nothing.'}
        </Note>
      </Swap>
    </Panel>
  );
}

export function T35Early2() {
  const [minutes, setMinutes] = useState(false);
  const cov = minutes ? 57.5 * 60 : 57.5;
  const sdH = Math.sqrt(10), sdM = Math.sqrt(332.5);
  const r = 57.5 / (sdH * sdM); // ≈ 0.997, unit-free
  return (
    <Panel tag="3.5 · Warm-up" title="Rescale the Units, Watch Covariance Explode"
      intro="Same students, hours switched to minutes. Covariance multiplies by 60; correlation does not move at all.">
      <BtnRow options={[{ v: 0, label: 'Study time in hours' }, { v: 1, label: 'Study time in minutes (×60)' }]}
        value={minutes ? 1 : 0} onPick={(v) => setMinutes(v === 1)} />
      <Bar label={`Cov(time, marks) [${minutes ? 'min·marks' : 'hour·marks'}]`} pct={(cov / 3450) * 100}
        color={C.amber} display={fmt(cov, minutes ? 0 : 1)} />
      <Bar label="Pearson r (unit-free)" pct={r * 100} color={C.teal} display={fmt(r, 3)} />
      <Note>
        Covariance carries units, so its size alone says nothing about strength — 3,450 is not “stronger” than 57.5.
        Dividing by both standard deviations (r = Cov / (sd<sub>x</sub>·sd<sub>y</sub>)) cancels the units.
      </Note>
    </Panel>
  );
}

export function T35Mid1() {
  const [step, setStep] = useState(1); // rows revealed
  const rows = HOURS.map((h, i) => ({ h, m: MARKS[i], dx: h - MEAN_H, dy: MARKS[i] - MEAN_M, p: (h - MEAN_H) * (MARKS[i] - MEAN_M) }));
  const sum = rows.slice(0, step).reduce((a, r) => a + r.p, 0);
  return (
    <Panel tag="3.5 · Worked example" title="Build the Covariance Table, Row by Row"
      intro="Click through the five students. Each deviation product lands in the running sum; divide by n−1 at the end.">
      <BtnRow options={[1, 2, 3, 4, 5].map((s) => ({ v: s, label: s === 5 ? 'All 5 → divide' : `Up to student ${s}` }))}
        value={step} onPick={setStep} />
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: C.mono, fontSize: '0.85rem' }}>
          <thead><tr>{['hours x', 'marks y', 'x−x̄', 'y−ȳ', 'product'].map((h) => (
            <th key={h} style={{ textAlign: 'right', padding: '6px 8px', color: C.muted, borderBottom: `1px solid ${C.border}` }}>{h}</th>))}</tr></thead>
          <tbody>
            {rows.map((r, i) => (
              <motion.tr key={i} animate={{ opacity: i < step ? 1 : 0.25, background: i === step - 1 ? 'rgba(0,200,255,0.08)' : 'transparent' }}
                transition={{ duration: 0.35 }}>
                {[r.h, r.m, r.dx, r.dy, r.p].map((v, j) => (
                  <td key={j} style={{ textAlign: 'right', padding: '6px 8px', color: j === 4 ? (v >= 0 ? C.emerald : C.magenta) : C.text }}>
                    {j >= 2 && v > 0 ? `+${v}` : v}</td>))}
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
      <Bar label="Running Σ products" pct={(sum / 230) * 100} color={C.cyan} display={`${sum} / 230`} />
      <Swap k={step === 5 ? 'done' : 'going'}>
        <Note>{step === 5
          ? <>Σ products = <strong>230</strong>. Sample covariance = 230 / (5−1) = <strong style={{ fontFamily: C.mono, color: C.cyan }}>57.5 hour·marks</strong>. Positive: more hours, more marks.</>
          : <>Running sum so far: <strong style={{ fontFamily: C.mono }}>{sum}</strong>. Keep going — every row here is (+,+) or (−,−), so the sum only grows.</>}</Note>
      </Swap>
    </Panel>
  );
}

export function T35Mid2() {
  const [n, setN] = useState(5);
  const S = 230; // fixed sum of products, to isolate the denominator effect
  const sample = S / (n - 1), pop = S / n, ratio = n / (n - 1);
  return (
    <Panel tag="3.5 · Concept" title="n−1 vs n: Bessel's Correction Shrinks with n"
      intro="Drag sample size n. The n−1 denominator inflates the estimate a lot for tiny samples, barely at all for large ones.">
      <SliderRow label="Sample size n" value={n} min={2} max={100} step={1} onChange={setN} />
      <Bar label={`Sample cov = 230/(n−1) = 230/${n - 1}`} pct={(sample / 230) * 100} color={C.cyan} display={fmt(sample, 1)} />
      <Bar label={`Population cov = 230/n = 230/${n}`} pct={(pop / 230) * 100} color={C.amber} display={fmt(pop, 1)} />
      <Note>
        Ratio sample/population = n/(n−1) = <strong style={{ fontFamily: C.mono, color: C.cyan }}>{fmt(ratio, 3)}×</strong>.
        Deviations from a sample mean are systematically too small (the mean was fitted to the data), so dividing by n−1
        corrects the downward bias. At n = 100 the correction is just 1%.
      </Note>
    </Panel>
  );
}

const COV3 = [[3.5, 19.4, -3.6], [19.4, 108.4, -19.8], [-3.6, -19.8, 3.87]];
const COV3_LABELS = ['Hours', 'Marks', 'Absences'];
export function T35Mid3() {
  const [cell, setCell] = useState<[number, number]>([0, 1]);
  const [i, j] = cell, v = COV3[i][j];
  const maxAbs = 108.4;
  const bg = (x: number) => `color-mix(in srgb, ${x >= 0 ? C.cyan : C.magenta} ${Math.round(8 + (Math.abs(x) / maxAbs) * 62)}%, transparent)`;
  return (
    <Panel tag="3.5 · Matrix" title="3×3 Covariance Matrix: Click Any Cell"
      intro="Diagonal cells are variances; off-diagonal cells are covariances. Click one to decode it — note the symmetry.">
      <div style={{ display: 'grid', gridTemplateColumns: 'auto repeat(3, 1fr)', gap: 6, maxWidth: 460, margin: '0 auto' }}>
        <div />{COV3_LABELS.map((l) => <div key={l} style={{ textAlign: 'center', fontSize: '0.8rem', color: C.muted }}>{l}</div>)}
        {COV3.map((row, ri) => (
          <React.Fragment key={ri}>
            <div style={{ display: 'flex', alignItems: 'center', fontSize: '0.8rem', color: C.muted }}>{COV3_LABELS[ri]}</div>
            {row.map((x, ci) => (
              <motion.button key={ci} whileTap={{ scale: 0.95 }} onClick={() => setCell([ri, ci])}
                animate={{ scale: i === ri && j === ci ? 1.06 : 1 }} transition={spring}
                style={{ padding: '0.9rem 0.3rem', borderRadius: 8, cursor: 'pointer', fontFamily: C.mono, fontWeight: 700,
                  background: bg(x), color: C.text, border: `2px solid ${i === ri && j === ci ? C.amber : C.border}` }}>
                {fmt(x, x % 1 === 0 ? 1 : 2)}
              </motion.button>
            ))}
          </React.Fragment>
        ))}
      </div>
      <Swap k={`${i}-${j}`}>
        <Note color={i === j ? C.teal : v >= 0 ? C.cyan : C.magenta}>
          {i === j
            ? <>Var({COV3_LABELS[i]}) = <strong style={{ fontFamily: C.mono }}>{v}</strong> → sd = √{v} ≈ <strong style={{ fontFamily: C.mono }}>{fmt(Math.sqrt(v))}</strong>. Diagonal = spread of one variable.</>
            : <>Cov({COV3_LABELS[i]}, {COV3_LABELS[j]}) = <strong style={{ fontFamily: C.mono }}>{v}</strong> → r = {v} / (√{COV3[i][i]}·√{COV3[j][j]}) ≈ <strong style={{ fontFamily: C.mono }}>{fmt(v / Math.sqrt(COV3[i][i] * COV3[j][j]), 3)}</strong>. {v >= 0 ? 'They rise together.' : 'One rises as the other falls.'} Mirror cell [{j + 1},{i + 1}] is identical — covariance is symmetric.</>}
        </Note>
      </Swap>
    </Panel>
  );
}

export function T35Mid4() {
  const [deg, setDeg] = useState(10);
  const S = [[4, 2.4], [2.4, 9]];
  const th = (deg * Math.PI) / 180, u = [Math.cos(th), Math.sin(th)];
  const variance = u[0] * u[0] * S[0][0] + 2 * u[0] * u[1] * S[0][1] + u[1] * u[1] * S[1][1]; // uᵀΣu
  const pcAngle = 0.5 * Math.atan2(2 * S[0][1], S[0][0] - S[1][1]) * (180 / Math.PI); // ≈68.1°, major axis
  const lamMax = (13 + Math.sqrt(25 + 4 * 5.76)) / 2, lamMin = (13 - Math.sqrt(25 + 4 * 5.76)) / 2;
  const W = 300, cx = W / 2, cy = 110, L = 95;
  const angleDiff = Math.abs(deg - pcAngle);
  const nearPc = angleDiff < 8 || angleDiff > 172;
  return (
    <Panel tag="3.5 · PCA bridge" title="Rotate a Direction, Feel the Variance Peak"
      intro="Sweep the angle θ. Variance along that direction, uᵀΣu, peaks exactly at the principal axis — that is PCA.">
      <SliderRow label="Direction angle θ" value={deg} min={0} max={179} step={1} onChange={setDeg} fmt={(v) => `${v}°`} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16, alignItems: 'center' }}>
        <svg viewBox={`0 0 ${W} 220`} style={{ width: '100%', background: C.layer, border: `1px solid ${C.border}`, borderRadius: 8 }} role="img" aria-label="Rotating direction over data ellipse">
          <ellipse cx={cx} cy={cy} rx={105} ry={52} fill={C.cyan} opacity={0.1} stroke={C.cyan} strokeDasharray="4 3"
            transform={`rotate(${-pcAngle} ${cx} ${cy})`} />
          <motion.line animate={{ x1: cx - L * u[0], y1: cy + L * u[1], x2: cx + L * u[0], y2: cy - L * u[1] }}
            transition={spring} stroke={nearPc ? C.emerald : C.amber} strokeWidth={3} strokeLinecap="round" />
          <text x={cx + 6} y={20} fill={C.muted} fontSize={11}>Σ = [[4, 2.4], [2.4, 9]]</text>
        </svg>
        <div>
          <Bar label="Variance along θ  (uᵀΣu)" pct={(variance / lamMax) * 100} color={nearPc ? C.emerald : C.amber} display={fmt(variance)} />
          <Bar label="Share of total variance (trace = 13)" pct={(variance / 13) * 100} color={C.teal} display={`${fmt((variance / 13) * 100, 0)}%`} />
          <Note color={nearPc ? C.emerald : C.cyan}>
            {nearPc
              ? <>You found it: θ ≈ {fmt(pcAngle, 0)}° is the <strong>first principal component</strong>, eigenvalue λ₁ = {fmt(lamMax)} ({fmt((lamMax / 13) * 100, 0)}% of all variance).</>
              : <>Peak waits at θ ≈ {fmt(pcAngle, 0)}° (λ₁ = {fmt(lamMax)}); the perpendicular trough is λ₂ = {fmt(lamMin)}. Eigenvectors of Σ point along these extremes.</>}
          </Note>
        </div>
      </div>
    </Panel>
  );
}

export function T35Capstone() {
  return (
    <Panel tag="3.5 · Capstone" title="Matrix Detective: Three Quick Checks"
      intro="Answer each check; the explanation animates in so you can see exactly where the reasoning lands.">
      <Quiz items={[
        { q: 'Cov(hours, marks) = 57.5, Cov(minutes, marks) = 3,450. Which relationship is stronger?',
          options: ['Minutes — bigger number', 'Hours', 'Identical strength'], answer: 2,
          why: 'Only the units changed (×60). r ≈ 0.997 either way; raw covariance cannot rank strength across units.' },
        { q: 'A covariance matrix has Cov(X, Y) = −19.8. What must Cov(Y, X) be?',
          options: ['+19.8', '−19.8', '1/19.8'], answer: 1,
          why: 'Covariance is symmetric: (x−x̄)(y−ȳ) is the same product either way round, so the matrix mirrors across its diagonal.' },
        { q: 'Sample covariance divides by n−1 mainly because…',
          options: ['It looks more advanced', 'Deviations from x̄ are biased small', 'n is always odd'], answer: 1,
          why: 'x̄ is fitted to the sample, shrinking deviations. Bessel’s correction (n−1) removes that downward bias.' },
      ]} />
    </Panel>
  );
}

export function T35Summary() {
  return (
    <Panel tag="3.5 · Summary" title="Covariance in Four Cards"
      intro="Tap each card to unfold it, then check the formula chips underneath against what you remember.">
      <SummaryCards
        cards={[
          { head: 'Sign = direction', body: 'Same-sign deviation products dominate → positive. Opposite signs → negative. Near zero → no linear co-movement.' },
          { head: 'Size = units', body: 'Magnitude scales with both variables’ units and spreads. Never compare raw covariances across different units.' },
          { head: 'Matrix form', body: 'Diagonal holds variances, off-diagonal covariances, symmetric across the diagonal. Σ feeds PCA via its eigenvectors.' },
          { head: 'Bridge to r', body: 'r = Cov(X,Y)/(sdX·sdY) strips the units, landing in [−1, +1] where strength can finally be compared.' },
        ]}
        formulas={['Cov = Σ(x−x̄)(y−ȳ)/(n−1)', 'r = Cov/(sdX·sdY)', 'Var(X) = Cov(X,X)', 'uᵀΣu = variance along u']} />
    </Panel>
  );
}

/* ================= 3.6 Feature Analysis ================= */

const FEATURES = [
  { name: 'study_hours', type: 'Numeric', target: 'marks', verdict: 'Keep', color: C.emerald, why: 'Known before the exam, strongly related to marks (r ≈ 0.99 in our toy data).' },
  { name: 'student_id', type: 'ID / categorical', target: 'marks', verdict: 'Drop', color: C.magenta, why: 'An identifier, not a measurement. Any pattern is memorisation, not signal.' },
  { name: 'final_grade_letter', type: 'Categorical', target: 'marks', verdict: 'Drop — leakage', color: C.magenta, why: 'Derived from marks itself and unknown at prediction time. Classic target leakage.' },
  { name: 'sleep_hours', type: 'Numeric', target: 'marks', verdict: 'Keep, check', color: C.amber, why: 'Plausible and available beforehand; verify its univariate strength and missingness first.' },
];
export function T36Early1() {
  const [sel, setSel] = useState(0);
  const f = FEATURES[sel];
  return (
    <Panel tag="3.6 · Warm-up" title="Feature Audit: One Card per Column"
      intro="Pick a column from the marks dataset. Type, timing and verdict update together — that trio is the audit.">
      <BtnRow options={FEATURES.map((x, i) => ({ v: i, label: x.name }))} value={sel} onPick={setSel} />
      <Swap k={sel}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 8 }}>
          {[['Type', f.type], ['Predicting', f.target], ['Verdict', f.verdict]].map(([k, v]) => (
            <div key={k} style={{ background: C.layer, border: `1px solid ${C.border}`, borderRadius: 8, padding: '0.8rem' }}>
              <div style={{ fontSize: '0.72rem', color: C.muted, textTransform: 'uppercase' }}>{k}</div>
              <div style={{ fontWeight: 700, marginTop: 4, color: k === 'Verdict' ? f.color : C.text, fontFamily: k === 'Verdict' ? undefined : C.mono }}>{v}</div>
            </div>
          ))}
        </div>
        <Note color={f.color}>{f.why}</Note>
      </Swap>
    </Panel>
  );
}

export function T36Early2() {
  const [leak, setLeak] = useState(false);
  return (
    <Panel tag="3.6 · Warm-up" title="Leakage Detector: Too Good to Be True"
      intro="Toggle the leaking feature in. Watch validation accuracy rocket — then ask whether it exists at prediction time.">
      <BtnRow options={[{ v: 0, label: 'Honest features only' }, { v: 1, label: 'Add final_grade_letter (leak)' }]}
        value={leak ? 1 : 0} onPick={(v) => setLeak(v === 1)} />
      <Bar label="Validation accuracy" pct={leak ? 99.2 : 78} color={leak ? C.magenta : C.teal} display={leak ? '99.2%' : '78.0%'} />
      <Bar label="Real accuracy on new students" pct={leak ? 51 : 76} color={C.amber} display={leak ? '≈51% (chance)' : '≈76%'} />
      <Swap k={leak ? 'leak' : 'honest'}>
        <Note color={leak ? C.magenta : C.teal}>
          {leak
            ? 'The grade letter is computed from marks, so the model just reads the answer. In production the letter does not exist yet — performance collapses.'
            : '78% from study and sleep hours is believable signal: both are known before the exam. A suspicious jump is your leakage alarm.'}
        </Note>
      </Swap>
    </Panel>
  );
}

const SCREEN = [
  { name: 'study_hours', variance: 92, missing: 2 },
  { name: 'sleep_hours', variance: 55, missing: 12 },
  { name: 'school_code', variance: 4, missing: 0 },
  { name: 'hobby_text', variance: 70, missing: 64 },
];
export function T36Mid1() {
  const [varMin, setVarMin] = useState(10);
  const [missMax, setMissMax] = useState(30);
  return (
    <Panel tag="3.6 · Univariate screen" title="Variance & Missingness Gates"
      intro="Drag the two thresholds. Features flip keep/drop live as they cross your variance floor or missingness ceiling.">
      <SliderRow label="Minimum variance score" value={varMin} min={0} max={100} step={1} onChange={setVarMin} />
      <SliderRow label="Maximum missing %" value={missMax} min={0} max={100} step={1} onChange={setMissMax} fmt={(v) => `${v}%`} />
      {SCREEN.map((f) => {
        const keep = f.variance >= varMin && f.missing <= missMax;
        return (
          <motion.div key={f.name} layout transition={spring}
            style={{ background: C.layer, border: `1px solid ${keep ? C.emerald : C.magenta}`, borderRadius: 8, padding: '0.7rem 0.9rem', marginBottom: 8, transition: 'border-color .3s' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
              <span style={{ fontFamily: C.mono, fontSize: '0.85rem' }}>{f.name}</span>
              <Tag type={keep ? 'green' : 'magenta'} size="sm">{keep ? 'KEEP' : 'DROP'}</Tag>
            </div>
            <Bar label="Variance score" pct={f.variance} color={f.variance >= varMin ? C.cyan : C.magenta} display={String(f.variance)} />
            <Bar label="Missing" pct={f.missing} color={f.missing <= missMax ? C.teal : C.magenta} display={`${f.missing}%`} />
          </motion.div>
        );
      })}
      <Note>Near-constant columns (school_code) carry almost no information; mostly-empty ones (hobby_text) cost more in imputation than they return.</Note>
    </Panel>
  );
}

export function T36Mid2() {
  const [r, setR] = useState(0.6);
  const vif = 1 / (1 - r * r);
  const zone = vif < 5 ? { t: 'Safe', c: C.emerald } : vif < 10 ? { t: 'Watch', c: C.amber } : { t: 'Multicollinear', c: C.magenta };
  return (
    <Panel tag="3.6 · Redundancy" title="Correlation → VIF: When Twins Fight"
      intro="Slide the correlation between study_hours and study_minutes. VIF stays calm, then explodes as r approaches 1.">
      <SliderRow label="Correlation r between the two features" value={r} min={0} max={0.99} step={0.01} onChange={setR} fmt={(v) => fmt(v)} />
      <Bar label="Shared variance r²" pct={r * r * 100} color={C.cyan} display={`${fmt(r * r * 100, 0)}%`} />
      <Bar label="VIF = 1/(1−r²)  (capped bar at 50)" pct={(Math.min(vif, 50) / 50) * 100} color={zone.c} display={fmt(vif, 1)} />
      <Note color={zone.c}>
        <strong>{zone.t}.</strong> {vif < 5
          ? 'Each feature still adds its own information; coefficients stay stable.'
          : vif < 10 ? 'Coefficients start wobbling — consider dropping one or regularising.'
          : 'The pair is nearly one feature twice: standard errors inflate and coefficient signs can flip. Drop or combine one.'}
        {' '}Rules of thumb: VIF &gt; 5 watch, &gt; 10 act.
      </Note>
    </Panel>
  );
}

const TESTS: Record<string, { test: string; why: string }> = {
  'num-num': { test: 'Pearson / Spearman correlation', why: 'Both continuous: measure linear (Pearson) or monotonic (Spearman) association.' },
  'cat-num': { test: 'ANOVA (or t-test for 2 groups)', why: 'Compare group means of the numeric target across categories.' },
  'num-cat': { test: 'ANOVA / point-biserial', why: 'Same comparison flipped: does the numeric feature differ across target classes?' },
  'cat-cat': { test: 'Chi-square / mutual information', why: 'Both categorical: test independence of counts, or measure shared information.' },
};
export function T36Mid3() {
  const [feat, setFeat] = useState<'num' | 'cat'>('num');
  const [tgt, setTgt] = useState<'num' | 'cat'>('num');
  const cell = TESTS[`${feat}-${tgt}`];
  const types = [{ v: 'num' as const, label: 'Numeric' }, { v: 'cat' as const, label: 'Categorical' }];
  return (
    <Panel tag="3.6 · Test chooser" title="Feature Type × Target Type → Right Test"
      intro="Set both types and watch the highlighted cell travel to the matching association test.">
      <div style={{ fontSize: '0.8rem', color: C.muted, marginBottom: 4 }}>Feature type</div>
      <BtnRow options={types} value={feat} onPick={setFeat} />
      <div style={{ fontSize: '0.8rem', color: C.muted, marginBottom: 4 }}>Target type</div>
      <BtnRow options={types} value={tgt} onPick={setTgt} />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        {(['num-num', 'cat-num', 'num-cat', 'cat-cat'] as const).map((k) => {
          const active = k === `${feat}-${tgt}`;
          return (
            <motion.div key={k} animate={{ scale: active ? 1.03 : 1, opacity: active ? 1 : 0.55 }} transition={spring}
              style={{ background: C.layer, border: `2px solid ${active ? C.cyan : C.border}`, borderRadius: 8, padding: '0.8rem' }}>
              <div style={{ fontSize: '0.72rem', color: C.muted, textTransform: 'uppercase' }}>{k.replace('-', ' → ')}</div>
              <div style={{ fontWeight: 700, fontSize: '0.88rem', marginTop: 4 }}>{TESTS[k].test}</div>
            </motion.div>
          );
        })}
      </div>
      <Swap k={`${feat}-${tgt}`}><Note>{cell.why} Mutual information also works for any pairing when relationships may be non-linear.</Note></Swap>
    </Panel>
  );
}

const PIPE_STEPS = [
  { head: '1 · Split first', body: 'Separate train/test before touching anything. The test set must stay unseen.', leak: false },
  { head: '2 · Fit on train only', body: 'Imputer medians, scaler means, encoders: learn them from training rows alone.', leak: false },
  { head: '3 · Transform both', body: 'Apply the frozen train statistics to train and test. No refitting on test.', leak: false },
  { head: '⚠ The leak', body: 'Scaling the whole dataset before splitting lets test statistics seep into training — scores inflate silently.', leak: true },
];
export function T36Mid4() {
  const [step, setStep] = useState(0);
  return (
    <Panel tag="3.6 · Pipeline" title="Train-Only Pipeline: Walk the Steps"
      intro="Advance step by step. The final card shows the exact point where leakage sneaks into careless pipelines.">
      <div style={{ display: 'flex', gap: 6, marginBottom: 12 }}>
        {PIPE_STEPS.map((s, i) => (
          <motion.button key={s.head} onClick={() => setStep(i)} whileTap={{ scale: 0.95 }}
            animate={{ flexGrow: step === i ? 2.2 : 1 }} transition={spring}
            style={{ padding: '8px 4px', borderRadius: 8, cursor: 'pointer', fontSize: '0.78rem', overflow: 'hidden', whiteSpace: 'nowrap',
              border: `1px solid ${step === i ? (s.leak ? C.magenta : C.cyan) : C.border}`,
              background: step === i ? C.layer2 : C.layer, color: s.leak ? C.magenta : C.text, fontWeight: step === i ? 700 : 400 }}>
            {s.head}
          </motion.button>
        ))}
      </div>
      <Swap k={step}>
        <Note color={PIPE_STEPS[step].leak ? C.magenta : C.teal}>{PIPE_STEPS[step].body}</Note>
      </Swap>
      <Bar label="Pipeline progress" pct={((step + 1) / PIPE_STEPS.length) * 100}
        color={PIPE_STEPS[step].leak ? C.magenta : C.teal} display={`${step + 1} / ${PIPE_STEPS.length}`} />
    </Panel>
  );
}

export function T36Capstone() {
  return (
    <Panel tag="3.6 · Capstone" title="Keep / Drop Challenge"
      intro="Three judgement calls from a real audit. Feedback animates in with the reasoning, not just the verdict.">
      <Quiz items={[
        { q: 'Feature “days_until_result_declared” correlates 0.98 with pass/fail. Keep it?',
          options: ['Keep — great signal', 'Drop — likely leakage', 'Keep but scale it'], answer: 1,
          why: 'Near-perfect correlation with a future-derived field is the leakage signature. Check timing before trusting strength.' },
        { q: 'study_hours and study_minutes both in the model, r = 0.999. Best move?',
          options: ['Keep both', 'Drop one (VIF ≈ 500)', 'Average the target'], answer: 1,
          why: 'VIF = 1/(1−0.999²) ≈ 500. They are the same feature in two units; one must go.' },
        { q: 'Categorical feature vs numeric target — which association test?',
          options: ['Pearson r', 'Chi-square', 'ANOVA'], answer: 2,
          why: 'ANOVA compares the numeric target’s means across the feature’s categories. Chi-square needs two categorical variables.' },
      ]} />
    </Panel>
  );
}

export function T36Summary() {
  return (
    <Panel tag="3.6 · Summary" title="Feature Analysis in Four Cards"
      intro="Tap through the audit order: type and timing first, statistics second, pipeline discipline always.">
      <SummaryCards
        cards={[
          { head: 'Audit first', body: 'For every column: what type is it, and is it known at prediction time? IDs and future fields go immediately.' },
          { head: 'Univariate screen', body: 'Near-zero variance or heavy missingness flags weak features before any modelling begins.' },
          { head: 'Redundancy check', body: 'Correlated twins inflate VIF = 1/(1−r²). Above 5 watch, above 10 drop or combine.' },
          { head: 'No leakage', body: 'Split first; fit imputers/scalers/encoders on train only; transform test with frozen statistics.' },
        ]}
        formulas={['VIF = 1/(1−r²)', 'num→num: correlation', 'cat→num: ANOVA', 'cat→cat: chi-square / MI']} />
    </Panel>
  );
}

/* ================= 3.7 Probability Distributions ================= */

/** Probability bars that spring between heights as parameters move. */
function ProbBars({ probs, labels, color = C.cyan, highlight }: {
  probs: number[]; labels: string[]; color?: string; highlight?: number;
}) {
  const max = Math.max(...probs, 0.01);
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 4, height: 150, padding: '0 4px' }}>
      {probs.map((p, i) => (
        <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', height: '100%' }}>
          <span style={{ fontSize: '0.62rem', fontFamily: C.mono, color: C.muted }}>{p >= 0.005 ? fmt(p) : ''}</span>
          <motion.div animate={{ height: `${(p / max) * 78}%` }} transition={spring}
            style={{ width: '100%', minHeight: 2, borderRadius: '4px 4px 0 0',
              background: highlight === i ? C.amber : color, opacity: highlight === undefined || highlight === i ? 1 : 0.75 }} />
          <span style={{ fontSize: '0.68rem', color: C.muted, marginTop: 3, fontFamily: C.mono }}>{labels[i]}</span>
        </div>
      ))}
    </div>
  );
}

export function T37Early1() {
  const [mode, setMode] = useState<'pmf' | 'pdf' | 'cdf'>('pmf');
  const dice = [1, 2, 3, 4, 5, 6].map(() => 1 / 6);
  const xs = Array.from({ length: 41 }, (_, i) => -3 + i * 0.15);
  const curve = (f: (x: number) => number) =>
    xs.map((x, i) => `${i === 0 ? 'M' : 'L'}${20 + ((x + 3) / 6) * 280},${130 - f(x) * (mode === 'pdf' ? 260 : 110)}`).join(' ');
  return (
    <Panel tag="3.7 · Warm-up" title="PMF vs PDF vs CDF: Three Views of Chance"
      intro="Switch views. Bars give exact probabilities, the PDF gives density, the CDF accumulates up to 1.">
      <BtnRow options={[{ v: 'pmf' as const, label: 'PMF (discrete)' }, { v: 'pdf' as const, label: 'PDF (continuous)' }, { v: 'cdf' as const, label: 'CDF (cumulative)' }]}
        value={mode} onPick={setMode} />
      <Swap k={mode}>
        {mode === 'pmf' ? (
          <ProbBars probs={dice} labels={['1', '2', '3', '4', '5', '6']} color={C.teal} />
        ) : (
          <svg viewBox="0 0 320 150" style={{ width: '100%', maxWidth: 440, display: 'block', margin: '0 auto' }} role="img" aria-label={mode === 'pdf' ? 'Normal PDF curve' : 'Normal CDF curve'}>
            <line x1={20} y1={130} x2={300} y2={130} stroke={C.border} />
            <motion.path key={mode} d={curve(mode === 'pdf' ? (x) => normPdf(x) : (x) => normCdf(x))}
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.7 }}
              fill="none" stroke={mode === 'pdf' ? C.cyan : C.amber} strokeWidth={2.5} />
            <text x={160} y={146} textAnchor="middle" fill={C.muted} fontSize={10}>x (standardised)</text>
          </svg>
        )}
        <Note color={mode === 'pmf' ? C.teal : mode === 'pdf' ? C.cyan : C.amber}>
          {mode === 'pmf' && <>Fair die: P(X = k) = 1/6 ≈ 0.167 for each face. Bar heights <em>are</em> probabilities and sum to 1.</>}
          {mode === 'pdf' && <>Normal density: height is <em>not</em> a probability — only area under the curve is. P(X = exactly 0) = 0.</>}
          {mode === 'cdf' && <>F(x) = P(X ≤ x): climbs from 0 to 1. Read “probability of at most x” straight off the height.</>}
        </Note>
      </Swap>
    </Panel>
  );
}

const SCENARIOS = [
  { label: 'Heads in 20 coin flips', dist: 'Binomial', why: 'Fixed trials (n = 20), each success/failure with constant p.' },
  { label: 'Support tickets per hour', dist: 'Poisson', why: 'Counting events in a fixed window with a known average rate λ.' },
  { label: 'Heights of students', dist: 'Normal', why: 'Continuous measurement clustered symmetrically around a mean.' },
  { label: 'Wait for the next bus', dist: 'Exponential', why: 'Time until the next event in a Poisson process; memoryless.' },
];
export function T37Early2() {
  const [sel, setSel] = useState(0);
  const s = SCENARIOS[sel];
  return (
    <Panel tag="3.7 · Warm-up" title="Distribution Chooser: Match the Story"
      intro="Pick a scenario. The distribution name and the clue that identifies it animate in together.">
      <BtnRow options={SCENARIOS.map((x, i) => ({ v: i, label: x.label }))} value={sel} onPick={setSel} />
      <Swap k={sel}>
        <div style={{ textAlign: 'center', padding: '0.6rem 0' }}>
          <motion.div initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={spring}
            style={{ fontSize: '1.8rem', fontWeight: 800, color: C.cyan }}>{s.dist}</motion.div>
          <div style={{ color: C.sub, fontSize: '0.9rem', marginTop: 4 }}>{s.why}</div>
        </div>
      </Swap>
      <Note>Ask two questions: <strong>count or measurement?</strong> and <strong>fixed trials, fixed window, or waiting time?</strong> The answers pick the family.</Note>
    </Panel>
  );
}

export function T37Mid1() {
  const [n, setN] = useState(10);
  const [p, setP] = useState(0.5);
  const probs = Array.from({ length: n + 1 }, (_, k) => comb(n, k) * p ** k * (1 - p) ** (n - k));
  const modeK = probs.indexOf(Math.max(...probs));
  return (
    <Panel tag="3.7 · Binomial" title="Binomial: n Trials, Success Chance p"
      intro="Drag n and p. The PMF reshapes live — watch its centre track the mean np and its spread widen with n.">
      <SliderRow label="Trials n" value={n} min={2} max={20} step={1} onChange={setN} />
      <SliderRow label="Success probability p" value={p} min={0.05} max={0.95} step={0.05} onChange={setP} fmt={(v) => fmt(v)} />
      <ProbBars probs={probs} labels={probs.map((_, k) => String(k))} highlight={modeK} />
      <Note>
        Mean np = <strong style={{ fontFamily: C.mono, color: C.cyan }}>{fmt(n * p, 1)}</strong>, sd = √(np(1−p)) ={' '}
        <strong style={{ fontFamily: C.mono }}>{fmt(Math.sqrt(n * p * (1 - p)))}</strong>. Most likely count: k = {modeK} with
        P = {fmt(probs[modeK], 3)}. P(X = k) = C(n,k)·p<sup>k</sup>(1−p)<sup>n−k</sup>.
      </Note>
    </Panel>
  );
}

export function T37Mid2() {
  const [lam, setLam] = useState(3);
  const K = 14;
  const probs = Array.from({ length: K + 1 }, (_, k) => (Math.exp(-lam) * lam ** k) / fact(k));
  const modeK = probs.indexOf(Math.max(...probs));
  return (
    <Panel tag="3.7 · Poisson" title="Poisson: Events per Window, Rate λ"
      intro="Slide λ, the average events per hour. The whole distribution marches right and spreads as the rate grows.">
      <SliderRow label="Rate λ (events per hour)" value={lam} min={0.5} max={10} step={0.5} onChange={setLam} fmt={(v) => fmt(v, 1)} />
      <ProbBars probs={probs} labels={probs.map((_, k) => String(k))} color={C.teal} highlight={modeK} />
      <Note>
        Mean = variance = λ = <strong style={{ fontFamily: C.mono, color: C.cyan }}>{fmt(lam, 1)}</strong> (sd = √λ = {fmt(Math.sqrt(lam))}).
        P(X = k) = e<sup>−λ</sup>λ<sup>k</sup>/k!. Most likely count right now: {modeK} events (P = {fmt(probs[modeK], 3)}).
      </Note>
    </Panel>
  );
}

export function T37Mid3() {
  const [mu, setMu] = useState(67);
  const [sd, setSd] = useState(10);
  const bands = [
    { z: 1, pct: '68%', color: C.emerald },
    { z: 2, pct: '95%', color: C.teal },
    { z: 3, pct: '99.7%', color: C.cyan },
  ];
  const lo = mu - 3.4 * sd, hi = mu + 3.4 * sd;
  const pos = (x: number) => ((x - lo) / (hi - lo)) * 100;
  const xs = Array.from({ length: 61 }, (_, i) => lo + ((hi - lo) * i) / 60);
  const path = xs.map((x, i) => `${i === 0 ? 'M' : 'L'}${(pos(x) / 100) * 320},${118 - normPdf(x, mu, sd) * sd * 250}`).join(' ');
  return (
    <Panel tag="3.7 · Normal" title="Empirical Rule: 68 – 95 – 99.7 Bands"
      intro="Move μ and σ for exam marks. Bands stretch with σ and slide with μ, but the percentages never change.">
      <SliderRow label="Mean μ (marks)" value={mu} min={40} max={90} step={1} onChange={setMu} />
      <SliderRow label="Standard deviation σ" value={sd} min={3} max={20} step={1} onChange={setSd} />
      <svg viewBox="0 0 320 130" style={{ width: '100%', maxWidth: 460, display: 'block', margin: '0 auto' }} role="img" aria-label="Normal curve with empirical rule bands">
        {bands.slice().reverse().map((b) => (
          <motion.rect key={b.z} animate={{ x: (pos(mu - b.z * sd) / 100) * 320, width: ((pos(mu + b.z * sd) - pos(mu - b.z * sd)) / 100) * 320 }}
            transition={spring} y={14} height={104} fill={b.color} opacity={0.14} rx={4} />
        ))}
        <motion.path animate={{ d: path }} transition={spring} fill="none" stroke={C.cyan} strokeWidth={2.5} />
        <motion.line animate={{ x1: (pos(mu) / 100) * 320, x2: (pos(mu) / 100) * 320 }} transition={spring} y1={10} y2={118} stroke={C.amber} strokeDasharray="4 3" />
      </svg>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'center', marginTop: 6 }}>
        {bands.map((b) => (
          <Tag key={b.z} type="teal" size="md">{b.pct}: {fmt(mu - b.z * sd, 0)}–{fmt(mu + b.z * sd, 0)} marks</Tag>
        ))}
      </div>
      <Note>Whatever μ and σ are, ≈68% of students fall within μ±σ, 95% within μ±2σ, 99.7% within μ±3σ.</Note>
    </Panel>
  );
}

export function T37Mid4() {
  const [lam, setLam] = useState(0.5); // events per minute
  const [t, setT] = useState(3);
  const survive = Math.exp(-lam * t);
  const ts = [0, 1, 2, 3, 4, 5, 6, 8, 10];
  return (
    <Panel tag="3.7 · Exponential" title="Waiting Time: P(wait > t) Decays"
      intro="Buses arrive as a Poisson process, rate λ per minute. Slide λ and t; survival bars shrink exponentially.">
      <SliderRow label="Rate λ (buses per minute)" value={lam} min={0.1} max={1.5} step={0.1} onChange={setLam} fmt={(v) => fmt(v, 1)} />
      <SliderRow label="Wait threshold t (minutes)" value={t} min={0} max={10} step={0.5} onChange={setT} fmt={(v) => fmt(v, 1)} />
      <ProbBars probs={ts.map((x) => Math.exp(-lam * x))} labels={ts.map((x) => `${x}m`)} color={C.amber}
        highlight={ts.indexOf(ts.reduce((a, b) => (Math.abs(b - t) < Math.abs(a - t) ? b : a)))} />
      <Bar label={`P(wait > ${fmt(t, 1)} min) = e^(−λt)`} pct={survive * 100} color={C.amber} display={fmt(survive, 3)} />
      <Note color={C.amber}>
        Mean wait = 1/λ = <strong style={{ fontFamily: C.mono }}>{fmt(1 / lam, 1)} min</strong>. Memoryless: having already waited
        5 minutes does not make a bus “due” — P(wait &gt; s+t | waited s) = P(wait &gt; t).
      </Note>
    </Panel>
  );
}

export function T37Capstone() {
  return (
    <Panel tag="3.7 · Capstone" title="Pick the Distribution"
      intro="Three stories, three families. The clue in each explanation is the phrase that should trigger the choice.">
      <Quiz items={[
        { q: 'Defective items in a batch of 50, each defective with p = 0.02.',
          options: ['Poisson', 'Binomial', 'Exponential'], answer: 1,
          why: 'Fixed number of trials (50) with success/failure each — Binomial(50, 0.02), mean 1.' },
        { q: 'Emails arriving per minute, averaging 4, no fixed cap.',
          options: ['Binomial', 'Normal', 'Poisson'], answer: 2,
          why: 'Counting events in a fixed window at rate λ = 4 — Poisson. Mean = variance = 4.' },
        { q: 'Time between machine failures, mean 200 hours.',
          options: ['Exponential', 'Binomial', 'Poisson'], answer: 0,
          why: 'Waiting time until the next event — Exponential with λ = 1/200 per hour, and it is memoryless.' },
      ]} />
    </Panel>
  );
}

export function T37Summary() {
  return (
    <Panel tag="3.7 · Summary" title="The Four Families at a Glance"
      intro="Tap each family card for its signature: what it counts, its parameters, and its mean.">
      <SummaryCards
        cards={[
          { head: 'Binomial(n, p)', body: 'Successes in n fixed trials. Mean np, variance np(1−p). PMF: C(n,k)p^k(1−p)^(n−k).' },
          { head: 'Poisson(λ)', body: 'Events in a fixed window at rate λ. Mean = variance = λ. PMF: e^−λ λ^k/k!.' },
          { head: 'Normal(μ, σ)', body: 'Continuous, symmetric bell. 68/95/99.7 within μ±1σ/2σ/3σ. Area = probability.' },
          { head: 'Exponential(λ)', body: 'Waiting time to next event. Mean 1/λ, P(wait>t) = e^−λt. Memoryless.' },
        ]}
        formulas={['PMF: P(X=k)', 'PDF: area = probability', 'CDF: F(x)=P(X≤x)', 'E[X] = Σ x·P(X=x)']} />
    </Panel>
  );
}

/* ================= 3.8 Hypothesis Testing ================= */

const CLAIMS = [
  { label: 'New method raises marks', h0: 'μ = 67 (no change)', h1: 'μ > 67', tail: 'One-tailed (right)' },
  { label: 'Coin is biased somehow', h0: 'p = 0.5 (fair)', h1: 'p ≠ 0.5', tail: 'Two-tailed' },
  { label: 'Drug lowers blood pressure', h0: 'μ = μ₀ (no effect)', h1: 'μ < μ₀', tail: 'One-tailed (left)' },
];
export function T38Early1() {
  const [sel, setSel] = useState(0);
  const c = CLAIMS[sel];
  return (
    <Panel tag="3.8 · Warm-up" title="Claim → H₀ vs H₁ Cards"
      intro="Pick a research claim. The null always says “nothing changed”; the alternative carries the claim and the tail.">
      <BtnRow options={CLAIMS.map((x, i) => ({ v: i, label: x.label }))} value={sel} onPick={setSel} />
      <Swap k={sel}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 8 }}>
          <div style={{ background: C.layer, border: `1px solid ${C.border}`, borderRadius: 8, padding: '0.9rem' }}>
            <Tag type="gray" size="sm">H₀ · null</Tag>
            <div style={{ fontFamily: C.mono, fontWeight: 700, marginTop: 8 }}>{c.h0}</div>
            <div style={{ fontSize: '0.8rem', color: C.sub, marginTop: 4 }}>Assumed true until evidence says otherwise.</div>
          </div>
          <div style={{ background: C.layer, border: `1px solid ${C.cyan}`, borderRadius: 8, padding: '0.9rem' }}>
            <Tag type="cyan" size="sm">H₁ · alternative</Tag>
            <div style={{ fontFamily: C.mono, fontWeight: 700, marginTop: 8, color: C.cyan }}>{c.h1}</div>
            <div style={{ fontSize: '0.8rem', color: C.sub, marginTop: 4 }}>{c.tail} — decided before seeing data.</div>
          </div>
        </div>
      </Swap>
      <Note>The test never “proves” H₀; it only asks whether the data are surprising <em>if</em> H₀ were true.</Note>
    </Panel>
  );
}

const ERRORS = [
  { head: 'Reject H₀ · H₀ true', name: 'Type I error', prob: 'P = α', color: C.magenta, body: 'False alarm: claiming an effect that is not real. You control its rate by choosing α (often 0.05).' },
  { head: 'Reject H₀ · H₀ false', name: 'Correct ✓ (power)', prob: 'P = 1 − β', color: C.emerald, body: 'You detected a real effect. This probability is the test’s power — bigger n raises it.' },
  { head: 'Fail to reject · H₀ true', name: 'Correct ✓', prob: 'P = 1 − α', color: C.emerald, body: 'No effect, none claimed. The everyday good outcome when H₀ holds.' },
  { head: 'Fail to reject · H₀ false', name: 'Type II error', prob: 'P = β', color: C.amber, body: 'Missed detection: a real effect slipped past, often because n or the effect was too small.' },
];
export function T38Early2() {
  const [sel, setSel] = useState(0);
  const e = ERRORS[sel];
  return (
    <Panel tag="3.8 · Warm-up" title="Type I / Type II Error Matrix"
      intro="Click each cell of decision × reality. Two cells are errors, two are correct — α and β price the mistakes.">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        {ERRORS.map((x, i) => (
          <motion.button key={x.head} onClick={() => setSel(i)} whileTap={{ scale: 0.97 }}
            animate={{ scale: sel === i ? 1.03 : 1, opacity: sel === i ? 1 : 0.65 }} transition={spring}
            style={{ textAlign: 'left', cursor: 'pointer', background: C.layer, borderRadius: 8, padding: '0.8rem',
              border: `2px solid ${sel === i ? x.color : C.border}`, color: C.text }}>
            <div style={{ fontSize: '0.72rem', color: C.muted }}>{x.head}</div>
            <div style={{ fontWeight: 700, color: x.color, marginTop: 3 }}>{x.name}</div>
            <div style={{ fontFamily: C.mono, fontSize: '0.8rem', marginTop: 2 }}>{x.prob}</div>
          </motion.button>
        ))}
      </div>
      <Swap k={sel}><Note color={e.color}>{e.body}</Note></Swap>
    </Panel>
  );
}

const Z_STEPS = [
  { head: 'Data', body: 'Sample of n = 25 students after the new method: mean x̄ = 75 marks, population sd σ = 10, old mean μ₀ = 70.' },
  { head: 'Standard error', body: 'SE = σ/√n = 10/√25 = 10/5 = 2 marks. Sample means wobble by about ±2 even with no real change.' },
  { head: 'z-statistic', body: 'z = (x̄ − μ₀)/SE = (75 − 70)/2 = 2.50. The observed mean sits 2.5 standard errors above the null.' },
  { head: 'p-value', body: 'Two-tailed p = 2·P(Z > 2.50) ≈ 0.012. If H₀ were true, a mean this extreme would occur about 1.2% of the time.' },
  { head: 'Decision', body: 'p = 0.012 < α = 0.05 → reject H₀. Evidence supports a real improvement — not proof, but strong evidence.' },
];
export function T38Mid1() {
  const [step, setStep] = useState(0);
  return (
    <Panel tag="3.8 · Worked test" title="From Data to Decision in Five Steps"
      intro="Walk the pipeline. Each step feeds the next: data → SE → z → p → decision, with numbers carried through.">
      <div style={{ display: 'flex', gap: 6, marginBottom: 12, flexWrap: 'wrap' }}>
        {Z_STEPS.map((s, i) => (
          <motion.button key={s.head} onClick={() => setStep(i)} whileTap={{ scale: 0.95 }}
            animate={{ scale: step === i ? 1.08 : 1, opacity: i <= step ? 1 : 0.55 }} transition={spring}
            style={{ padding: '7px 12px', borderRadius: 999, cursor: 'pointer', fontSize: '0.8rem',
              border: `1px solid ${step === i ? C.cyan : C.border}`, background: step === i ? C.cyan : C.layer,
              color: step === i ? '#0b1220' : C.text, fontWeight: step === i ? 700 : 400, transition: 'background .25s, color .25s' }}>
            {i + 1}. {s.head}
          </motion.button>
        ))}
      </div>
      <Swap k={step}><Note>{Z_STEPS[step].body}</Note></Swap>
      <Bar label="Pipeline progress" pct={((step + 1) / Z_STEPS.length) * 100} color={C.teal} display={`${step + 1} / ${Z_STEPS.length}`} />
    </Panel>
  );
}

export function T38Mid2() {
  const [p, setP] = useState(0.2);
  const alpha = 0.05;
  const strength = p < 0.001 ? 'Very strong' : p < 0.01 ? 'Strong' : p < alpha ? 'Moderate' : p < 0.1 ? 'Weak / borderline' : 'Little to none';
  // log scale position so small p values get room: p in [0.0005, 0.5]
  const pos = (v: number) => ((Math.log10(0.5) - Math.log10(v)) / (Math.log10(0.5) - Math.log10(0.0005))) * 100;
  return (
    <Panel tag="3.8 · p-value" title="p-Value Scale vs the α Line"
      intro="Slide p (log scale). Evidence strengthens leftwards; crossing α = 0.05 flips the formal decision.">
      <SliderRow label="p-value" value={p} min={0.001} max={0.5} step={0.001} onChange={setP} fmt={(v) => fmt(v, 3)} />
      <div style={{ position: 'relative', height: 26, background: `linear-gradient(to right, ${C.emerald}, ${C.teal}, ${C.amber}, ${C.magenta})`, borderRadius: 6, opacity: 0.85 }}>
        <div style={{ position: 'absolute', left: `${pos(alpha)}%`, top: -4, bottom: -4, width: 3, background: '#fff', borderRadius: 2 }} />
        <motion.div animate={{ left: `calc(${pos(p)}% - 9px)` }} transition={spring}
          style={{ position: 'absolute', top: 3, width: 18, height: 18, borderRadius: '50%', background: '#0b1220', border: '3px solid #fff' }} />
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: C.muted, marginTop: 4 }}>
        <span>p = 0.5 · no evidence</span><span>α = 0.05 line</span><span>p → 0 · overwhelming</span>
      </div>
      <Swap k={strength}>
        <Note color={p < alpha ? C.emerald : C.amber}>
          Evidence against H₀: <strong>{strength}</strong>. {p < alpha
            ? `p = ${fmt(p, 3)} < 0.05 → reject H₀ at the 5% level.`
            : `p = ${fmt(p, 3)} ≥ 0.05 → fail to reject H₀ (not “accept H₀”).`}
          {' '}p is P(data this extreme | H₀), never P(H₀ is true).
        </Note>
      </Swap>
    </Panel>
  );
}

export function T38Mid3() {
  const [two, setTwo] = useState(true);
  const alpha = 0.05;
  const crit = two ? 1.96 : 1.645;
  const xs = Array.from({ length: 81 }, (_, i) => -3.6 + i * 0.09);
  const X = (x: number) => 20 + ((x + 3.6) / 7.2) * 280;
  const Y = (x: number) => 125 - normPdf(x) * 260;
  const curvePath = xs.map((x, i) => `${i === 0 ? 'M' : 'L'}${X(x)},${Y(x)}`).join(' ');
  const tailPath = (from: number, to: number) => {
    const pts = xs.filter((x) => x >= from && x <= to);
    return `M${X(from)},125 ` + pts.map((x) => `L${X(x)},${Y(x)}`).join(' ') + ` L${X(to)},125 Z`;
  };
  return (
    <Panel tag="3.8 · Tails" title="One-Tailed vs Two-Tailed Rejection Regions"
      intro="Toggle the test type. The same α = 0.05 either splits across both tails or concentrates in one.">
      <BtnRow options={[{ v: 1, label: 'Two-tailed (H₁: μ ≠ μ₀)' }, { v: 0, label: 'One-tailed (H₁: μ > μ₀)' }]}
        value={two ? 1 : 0} onPick={(v) => setTwo(v === 1)} />
      <svg viewBox="0 0 320 145" style={{ width: '100%', maxWidth: 460, display: 'block', margin: '0 auto' }} role="img" aria-label="Normal curve with rejection region">
        <line x1={20} y1={125} x2={300} y2={125} stroke={C.border} />
        <AnimatePresence initial={false}>
          {two && (
            <motion.path key="left" d={tailPath(-3.6, -crit)} fill={C.magenta} initial={{ opacity: 0 }} animate={{ opacity: 0.55 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }} />
          )}
        </AnimatePresence>
        <motion.path key={two ? 'r2' : 'r1'} d={tailPath(crit, 3.6)} fill={C.magenta}
          initial={{ opacity: 0 }} animate={{ opacity: 0.55 }} transition={{ duration: 0.4 }} />
        <path d={curvePath} fill="none" stroke={C.cyan} strokeWidth={2.5} />
        <motion.line animate={{ x1: X(crit), x2: X(crit) }} transition={spring} y1={30} y2={125} stroke={C.amber} strokeDasharray="4 3" />
        {two && <line x1={X(-crit)} x2={X(-crit)} y1={30} y2={125} stroke={C.amber} strokeDasharray="4 3" />}
        <text x={X(crit)} y={20} textAnchor="middle" fill={C.amber} fontSize={11}>+{fmt(crit)}</text>
        {two && <text x={X(-crit)} y={20} textAnchor="middle" fill={C.amber} fontSize={11}>−1.96</text>}
        <text x={160} y={141} textAnchor="middle" fill={C.muted} fontSize={10}>z under H₀ · shaded = reject H₀ (α = 0.05)</text>
      </svg>
      <Swap k={two ? 'two' : 'one'}>
        <Note color={C.magenta}>
          {two
            ? 'Two-tailed: α/2 = 0.025 in each tail, critical values ±1.96. Use when either direction would matter.'
            : 'One-tailed: all α = 0.05 in the right tail, critical value +1.645 — easier to reject, but a huge effect the other way counts for nothing. Choose before seeing data.'}
        </Note>
      </Swap>
    </Panel>
  );
}

export function T38Mid4() {
  const [logN, setLogN] = useState(2); // n = 10^logN
  const n = Math.round(10 ** logN);
  const diff = 1, sd = 10; // tiny 1-mark effect, sd 10 → Cohen's d = 0.1
  const se = sd / Math.sqrt(n);
  const z = diff / se;
  const p = 2 * (1 - normCdf(z));
  return (
    <Panel tag="3.8 · Significance ≠ importance" title="Huge n Makes Tiny Effects “Significant”"
      intro="A trivial 1-mark gain (d = 0.1). Grow the sample and watch p collapse while the effect stays trivial.">
      <SliderRow label="Sample size n (log scale)" value={logN} min={1} max={4} step={0.05} onChange={setLogN}
        fmt={() => n.toLocaleString()} />
      <Bar label="Effect size (fixed: 1 mark, d = 0.1)" pct={10} color={C.amber} display="1 mark" />
      <Bar label="Standard error σ/√n" pct={Math.min(100, (se / 3.2) * 100)} color={C.teal} display={fmt(se, 3)} />
      <Bar label="Evidence −log₁₀(p)  (bar caps at 6)" pct={(Math.min(-Math.log10(Math.max(p, 1e-12)), 6) / 6) * 100}
        color={p < 0.05 ? C.emerald : C.magenta} display={`p = ${p < 0.001 ? p.toExponential(1) : fmt(p, 3)}`} />
      <Note color={p < 0.05 ? C.emerald : C.magenta}>
        z = 1/SE = <strong style={{ fontFamily: C.mono }}>{fmt(z)}</strong>. {p < 0.05
          ? 'Statistically significant — yet still just 1 mark. Report the effect size and confidence interval, not p alone.'
          : 'Not significant yet: the noise (SE) still swamps the 1-mark signal. More data shrinks SE, not the effect.'}
      </Note>
    </Panel>
  );
}

export function T38Capstone() {
  return (
    <Panel tag="3.8 · Capstone" title="Conclusion Checker: Wording Matters"
      intro="Three conclusions students actually write. Pick the statistically honest one each time.">
      <Quiz items={[
        { q: 'p = 0.32, α = 0.05. Correct conclusion?',
          options: ['Accept H₀ — proven no effect', 'Fail to reject H₀', 'H₁ is false'], answer: 1,
          why: 'Absence of evidence is not evidence of absence. We only fail to reject; H₀ is never “proven”.' },
        { q: 'p = 0.03. What does it mean?',
          options: ['3% chance H₀ is true', '97% chance H₁ is true', 'If H₀ true, data this extreme occur 3% of the time'], answer: 2,
          why: 'p conditions on H₀ being true: P(data | H₀), not P(H₀ | data). The first two are the classic misreadings.' },
        { q: 'n = 50,000 gives p < 0.001 for a 0.2-mark gain. Best report?',
          options: ['Breakthrough improvement!', 'Significant but practically negligible; report effect size', 'Hide the p-value'], answer: 1,
          why: 'Huge n detects trivial effects. Significance answers “is it real?”, effect size answers “does it matter?”' },
      ]} />
    </Panel>
  );
}

export function T38Summary() {
  return (
    <Panel tag="3.8 · Summary" title="Hypothesis Testing in Four Cards"
      intro="Tap each card: the setup, the errors, the p-value, and the significance-versus-importance warning.">
      <SummaryCards
        cards={[
          { head: 'H₀ vs H₁', body: 'H₀ = no effect/change, assumed true. H₁ carries the claim and sets one- vs two-tailed before data arrive.' },
          { head: 'Two errors', body: 'Type I (false alarm) rate = α, chosen by you. Type II (miss) rate = β; power = 1−β grows with n and effect size.' },
          { head: 'p-value', body: 'P(data this extreme | H₀). Reject H₀ when p < α; otherwise fail to reject — never “accept” or “prove” H₀.' },
          { head: 'Effect size', body: 'Significance ≠ importance. Always pair p with the effect size and a confidence interval.' },
        ]}
        formulas={['z = (x̄−μ₀)/(σ/√n)', 'reject H₀ if p < α', 'α = P(Type I)', 'power = 1−β']} />
    </Panel>
  );
}
