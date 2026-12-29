'use client';

import React, { useMemo, useState } from 'react';
import { Tag } from '@carbon/react';
import { AnimatePresence, motion } from 'framer-motion';

/* Shared chrome: every block is a ds-glass-panel card, Carbon Tag label,
   one short intro line, controls, then a live visual that morphs (never
   jump-cuts) so cause -> effect is visible. */
type TagType = 'teal' | 'blue' | 'green' | 'magenta' | 'purple' | 'cyan' | 'gray';
const SPRING = { type: 'spring', stiffness: 160, damping: 24 } as const;
const EASE = { duration: 0.45, ease: 'easeInOut' } as const;

function Panel({ tag, type = 'teal', title, intro, children }: {
  tag: string; type?: TagType; title: string; intro: string; children: React.ReactNode;
}) {
  return (
    <motion.div className="ds-glass-panel" initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }} transition={EASE}
      style={{ padding: '1.5rem', borderRadius: '4px', border: '1px solid var(--ds-border-subtle)', marginBottom: '1.5rem', background: 'var(--cds-layer-01, var(--ds-bg-surface))' }}>
      <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '0.6rem', flexWrap: 'wrap' }}>
        <Tag type={type} size="md">{tag}</Tag>
        <span style={{ fontWeight: 600, color: 'var(--ds-text-primary)' }}>{title}</span>
      </div>
      <p style={{ color: 'var(--ds-text-secondary)', lineHeight: 1.5, margin: '0 0 1rem', fontSize: '0.9375rem' }}>{intro}</p>
      {children}
    </motion.div>
  );
}

function Btns<T extends string | number>({ options, value, onPick, color = 'var(--ds-cyan)' }: {
  options: { v: T; label: string }[]; value: T; onPick: (v: T) => void; color?: string;
}) {
  return (
    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '1rem' }}>
      {options.map((o) => (
        <motion.button key={String(o.v)} whileTap={{ scale: 0.95 }} onClick={() => onPick(o.v)}
          style={{ padding: '6px 12px', borderRadius: '4px', cursor: 'pointer', fontSize: '0.8125rem',
            border: `1px solid ${value === o.v ? color : 'var(--ds-border-subtle)'}`,
            background: value === o.v ? color : 'var(--cds-layer-02, transparent)',
            color: value === o.v ? '#0b1020' : 'var(--ds-text-primary)', fontWeight: value === o.v ? 700 : 400,
            transition: 'background .25s, color .25s, border-color .25s' }}>
          {o.label}
        </motion.button>
      ))}
    </div>
  );
}

function Range({ label, min, max, step, value, onChange, fmt }: {
  label: string; min: number; max: number; step: number; value: number;
  onChange: (v: number) => void; fmt?: (v: number) => string;
}) {
  return (
    <label style={{ display: 'block', color: 'var(--ds-text-primary)', fontSize: '0.875rem', marginBottom: '0.75rem' }}>
      {label}: <strong style={{ fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-cyan)' }}>{fmt ? fmt(value) : value}</strong>
      <input type="range" min={min} max={max} step={step} value={value} aria-label={label}
        onChange={(e) => onChange(Number(e.target.value))} style={{ width: '100%', accentColor: 'var(--ds-cyan)' }} />
    </label>
  );
}

function Bar({ pct, color, label, right }: { pct: number; color: string; label: string; right: string }) {
  return (
    <div style={{ marginBottom: '0.6rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8125rem', color: 'var(--ds-text-secondary)' }}>
        <span>{label}</span><span style={{ fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-text-primary)' }}>{right}</span>
      </div>
      <div style={{ height: 14, borderRadius: 3, background: 'var(--cds-layer-02, rgba(127,127,127,.18))', overflow: 'hidden' }}>
        <motion.div animate={{ width: `${Math.max(0, Math.min(100, pct))}%` }} transition={SPRING}
          style={{ height: '100%', background: color, borderRadius: 3 }} />
      </div>
    </div>
  );
}

function Note({ children, color = 'var(--ds-text-secondary)' }: { children: React.ReactNode; color?: string }) {
  return (
    <AnimatePresence mode="wait">
      <motion.p key={String(children)} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.25 }} style={{ color, lineHeight: 1.5, margin: '0.75rem 0 0', fontSize: '0.9rem' }}>
        {children}
      </motion.p>
    </AnimatePresence>
  );
}

type Q = { q: string; options: string[]; answer: number; why: string };
function Quiz({ questions }: { questions: Q[] }) {
  const [picked, setPicked] = useState<(number | null)[]>(questions.map(() => null));
  const score = picked.filter((p, i) => p === questions[i].answer).length;
  return (
    <div>
      {questions.map((item, qi) => (
        <div key={qi} style={{ marginBottom: '1rem', padding: '0.9rem', borderRadius: 4, border: '1px solid var(--ds-border-subtle)', background: 'var(--cds-layer-02, transparent)' }}>
          <div style={{ color: 'var(--ds-text-primary)', fontWeight: 600, marginBottom: '0.5rem', fontSize: '0.9rem' }}>{qi + 1}. {item.q}</div>
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {item.options.map((op, oi) => {
              const chosen = picked[qi] === oi;
              const right = oi === item.answer;
              return (
                <motion.button key={oi} whileTap={{ scale: 0.96 }}
                  onClick={() => setPicked(picked.map((p, i) => (i === qi ? oi : p)))}
                  style={{ padding: '6px 12px', borderRadius: 4, cursor: 'pointer', fontSize: '0.8125rem',
                    border: `1px solid ${chosen ? (right ? 'var(--ds-emerald)' : 'var(--ds-magenta)') : 'var(--ds-border-subtle)'}`,
                    background: chosen ? (right ? 'var(--ds-emerald)' : 'var(--ds-magenta)') : 'transparent',
                    color: chosen ? '#0b1020' : 'var(--ds-text-primary)', fontWeight: chosen ? 700 : 400, transition: 'all .25s' }}>
                  {op}
                </motion.button>
              );
            })}
          </div>
          <AnimatePresence>
            {picked[qi] !== null && (
              <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                style={{ margin: '0.6rem 0 0', fontSize: '0.85rem', overflow: 'hidden',
                  color: picked[qi] === item.answer ? 'var(--ds-emerald)' : 'var(--ds-amber)' }}>
                {picked[qi] === item.answer ? '✓ ' : '✗ '}{item.why}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      ))}
      <div style={{ fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-cyan)', fontSize: '0.875rem' }}>
        Score: {score}/{questions.length}{score === questions.length ? ' — all correct 🎉' : ''}
      </div>
    </div>
  );
}

function SummaryCards({ cards, chips }: { cards: { h: string; b: string }[]; chips: string[] }) {
  const [open, setOpen] = useState(0);
  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '0.75rem' }}>
        {cards.map((c, i) => (
          <motion.button key={c.h} layout onClick={() => setOpen(i)} whileHover={{ y: -3 }}
            animate={{ borderColor: open === i ? 'var(--ds-cyan)' : 'var(--ds-border-subtle)' }}
            style={{ textAlign: 'left', padding: '0.9rem', borderRadius: 4, cursor: 'pointer',
              border: '1px solid var(--ds-border-subtle)', background: 'var(--cds-layer-02, transparent)' }}>
            <div style={{ fontWeight: 700, color: open === i ? 'var(--ds-cyan)' : 'var(--ds-text-primary)', fontSize: '0.9rem' }}>{c.h}</div>
            <AnimatePresence initial={false}>
              {open === i && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                  style={{ overflow: 'hidden', color: 'var(--ds-text-secondary)', fontSize: '0.83rem', lineHeight: 1.45, marginTop: 6 }}>
                  {c.b}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        ))}
      </div>
      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: '1rem' }}>
        {chips.map((chip, i) => (
          <motion.span key={chip} initial={{ opacity: 0, scale: 0.85 }} whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }} transition={{ delay: i * 0.08 }}
            style={{ fontFamily: 'var(--ds-font-mono)', fontSize: '0.78rem', padding: '4px 10px', borderRadius: 999,
              border: '1px solid var(--ds-teal)', color: 'var(--ds-teal)' }}>{chip}</motion.span>
        ))}
      </div>
    </div>
  );
}

/* ---- F-distribution maths (regularised incomplete beta) ---- */
function lgamma(x: number): number {
  const c = [0.9999999999998099, 676.5203681218851, -1259.1392167224028, 771.3234287776531,
    -176.6150291621406, 12.507343278686905, -0.13857109526572012, 9.984369578019572e-6, 1.5056327351493116e-7];
  if (x < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * x)) - lgamma(1 - x);
  const z = x - 1; let a = c[0]; const t = z + 7.5;
  for (let i = 1; i < 9; i++) a += c[i] / (z + i);
  return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(a);
}
function betacf(a: number, b: number, x: number): number {
  const MAX = 200, EPS = 3e-12, FPMIN = 1e-300;
  const qab = a + b, qap = a + 1, qam = a - 1;
  let c = 1, d = 1 - (qab * x) / qap; if (Math.abs(d) < FPMIN) d = FPMIN; d = 1 / d; let h = d;
  for (let m = 1; m <= MAX; m++) {
    const m2 = 2 * m;
    let aa = (m * (b - m) * x) / ((qam + m2) * (a + m2));
    d = 1 + aa * d; if (Math.abs(d) < FPMIN) d = FPMIN;
    c = 1 + aa / c; if (Math.abs(c) < FPMIN) c = FPMIN;
    d = 1 / d; h *= d * c;
    aa = (-(a + m) * (qab + m) * x) / ((a + m2) * (qap + m2));
    d = 1 + aa * d; if (Math.abs(d) < FPMIN) d = FPMIN;
    c = 1 + aa / c; if (Math.abs(c) < FPMIN) c = FPMIN;
    d = 1 / d; const del = d * c; h *= del;
    if (Math.abs(del - 1) < EPS) break;
  }
  return h;
}
function ibeta(x: number, a: number, b: number): number {
  if (x <= 0) return 0; if (x >= 1) return 1;
  const bt = Math.exp(lgamma(a + b) - lgamma(a) - lgamma(b) + a * Math.log(x) + b * Math.log(1 - x));
  return x < (a + 1) / (a + b + 2) ? (bt * betacf(a, b, x)) / a : 1 - (bt * betacf(b, a, 1 - x)) / b;
}
const fCdf = (f: number, d1: number, d2: number) => ibeta((d1 * f) / (d1 * f + d2), d1 / 2, d2 / 2);
function fCrit(d1: number, d2: number, alpha = 0.05): number {
  let lo = 0, hi = 100;
  for (let i = 0; i < 60; i++) { const mid = (lo + hi) / 2; if (fCdf(mid, d1, d2) < 1 - alpha) lo = mid; else hi = mid; }
  return (lo + hi) / 2;
}
function fPdf(f: number, d1: number, d2: number): number {
  if (f <= 0) return 0;
  const logPdf = lgamma((d1 + d2) / 2) - lgamma(d1 / 2) - lgamma(d2 / 2)
    + (d1 / 2) * Math.log(d1 / d2) + (d1 / 2 - 1) * Math.log(f)
    - ((d1 + d2) / 2) * Math.log(1 + (d1 * f) / d2);
  return Math.exp(logPdf);
}

/* ================= 3.9 ANOVA ================= */

export function T39Early1() {
  const [k, setK] = useState(4);
  const alpha = 0.05;
  const comparisons = (k * (k - 1)) / 2;
  const fwer = 1 - Math.pow(1 - alpha, comparisons);
  return (
    <Panel tag="Section 3.9" title="Why not just run many t-tests?"
      intro="Each extra pairwise t-test is another chance for a false alarm. Add groups and watch the family-wise error inflate.">
      <Range label="Number of groups (k)" min={2} max={8} step={1} value={k} onChange={setK} />
      <Bar pct={(comparisons / 28) * 100} color="var(--ds-cyan)" label="Pairwise comparisons  k(k−1)/2" right={`${comparisons}`} />
      <Bar pct={alpha * 100} color="var(--ds-teal)" label="Error rate of ONE t-test (α)" right="5.0%" />
      <Bar pct={fwer * 100} color={fwer > 0.3 ? 'var(--ds-magenta)' : 'var(--ds-amber)'}
        label="Family-wise error  1 − (1−α)^comparisons" right={`${(fwer * 100).toFixed(1)}%`} />
      <Note color={fwer > 0.3 ? 'var(--ds-magenta)' : 'var(--ds-text-secondary)'}>
        {k === 2
          ? 'With 2 groups there is 1 comparison — a t-test is exactly right.'
          : `With ${k} groups, ${comparisons} t-tests give a ${(fwer * 100).toFixed(0)}% chance of at least one false “significant” result. ANOVA tests all means in ONE test at α = 5%.`}
      </Note>
    </Panel>
  );
}

const DOT_OFFSETS = [-14, -9, -5, -2, 0, 3, 6, 10, 13, 16];
export function T39Early2() {
  const [mode, setMode] = useState<'signal' | 'noise'>('signal');
  const means = mode === 'signal' ? [55, 75, 95] : [72, 75, 78];
  const sd = mode === 'signal' ? 5 : 14;
  const colors = ['var(--ds-cyan)', 'var(--ds-teal)', 'var(--ds-magenta)'];
  const W = 520, H = 210, PAD = 40;
  const x = (v: number) => PAD + ((v - 20) / 110) * (W - 2 * PAD);
  return (
    <Panel tag="Section 3.9" title="Between-group vs within-group variance"
      intro="ANOVA compares how far group means spread (signal) against scatter inside each group (noise). Toggle the scenario.">
      <Btns value={mode} onPick={setMode} options={[
        { v: 'signal', label: 'Means far apart, tight groups' },
        { v: 'noise', label: 'Means close, noisy groups' }]} />
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', maxWidth: 560, display: 'block', margin: '0 auto' }} role="img" aria-label="Dot plots per group">
        {means.map((m, gi) => (
          <g key={gi}>
            <text x={8} y={45 + gi * 60} fill="var(--ds-text-muted)" fontSize="11">{'ABC'[gi]}</text>
            <motion.line animate={{ x1: x(m), x2: x(m) }} transition={SPRING} y1={22 + gi * 60} y2={62 + gi * 60}
              stroke={colors[gi]} strokeWidth={2.5} />
            {DOT_OFFSETS.map((o, di) => (
              <motion.circle key={di} r={5} fill={colors[gi]} opacity={0.8}
                animate={{ cx: x(m + (o * sd) / 8), cy: 42 + gi * 60 + ((di % 3) - 1) * 9 }} transition={SPRING} />
            ))}
            <motion.text animate={{ x: x(m) }} transition={SPRING} y={16 + gi * 60} textAnchor="middle"
              fill="var(--ds-text-primary)" fontSize="11" fontWeight={700}>mean {m}</motion.text>
          </g>
        ))}
      </svg>
      <Note>
        {mode === 'signal'
          ? 'Between-group variance is large, within-group variance small → F will be big → means really differ.'
          : 'Means barely move while dots scatter widely → F near 1 → gaps are plausibly just noise.'}
      </Note>
    </Panel>
  );
}

export function T39Mid1() {
  const [spread, setSpread] = useState(10);
  const [sd, setSd] = useState(6);
  const n = 10, k = 3, grand = 75;
  const means = [grand - spread, grand, grand + spread];
  const ssb = means.reduce((a, m) => a + n * (m - grand) ** 2, 0);
  const ssw = (k * n - k) * sd * sd;
  const sst = ssb + ssw;
  const f = (ssb / (k - 1)) / (ssw / (k * n - k));
  return (
    <Panel tag="Section 3.9" title="Splitting total variation: SST = SSB + SSW"
      intro="Every mark's deviation splits into a between-group part and a within-group part. Slide both and watch the shares trade off.">
      <Range label="Mean spread (± marks)" min={0} max={20} step={1} value={spread} onChange={setSpread} />
      <Range label="Within-group SD" min={2} max={15} step={0.5} value={sd} onChange={setSd} />
      <div style={{ display: 'flex', height: 34, borderRadius: 4, overflow: 'hidden', border: '1px solid var(--ds-border-subtle)' }}>
        <motion.div animate={{ width: `${sst ? (ssb / sst) * 100 : 0}%` }} transition={SPRING}
          style={{ background: 'var(--ds-cyan)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0b1020', fontWeight: 700, fontSize: '0.8rem', overflow: 'hidden', whiteSpace: 'nowrap' }}>
          SSB {ssb.toFixed(0)}
        </motion.div>
        <motion.div animate={{ width: `${sst ? (ssw / sst) * 100 : 100}%` }} transition={SPRING}
          style={{ background: 'var(--ds-magenta)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0b1020', fontWeight: 700, fontSize: '0.8rem', overflow: 'hidden', whiteSpace: 'nowrap' }}>
          SSW {ssw.toFixed(0)}
        </motion.div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--ds-font-mono)', fontSize: '0.85rem', color: 'var(--ds-text-primary)', marginTop: '0.7rem', flexWrap: 'wrap', gap: 8 }}>
        <span>SST = {sst.toFixed(0)}</span>
        <span>η² = SSB/SST = {sst ? (ssb / sst).toFixed(3) : '0'}</span>
        <span style={{ color: f > 3.35 ? 'var(--ds-emerald)' : 'var(--ds-amber)' }}>F = MSB/MSW = {f.toFixed(2)}</span>
      </div>
      <Note>{f > 3.35
        ? 'F beats the ≈3.35 critical value (df 2, 27): the between-group slice is too big to be noise.'
        : 'F is under ≈3.35 (df 2, 27): within-group noise can explain the mean gaps.'}</Note>
    </Panel>
  );
}

export function T39Mid2() {
  const [d1, setD1] = useState(2);
  const [d2, setD2] = useState(27);
  const crit = useMemo(() => fCrit(d1, d2), [d1, d2]);
  const W = 520, H = 230, PAD = 42, XMAX = 6;
  const pts = useMemo(() => Array.from({ length: 81 }, (_, i) => {
    const f = 0.02 + (i / 80) * XMAX;
    return { f, y: fPdf(f, d1, d2) };
  }), [d1, d2]);
  const ymax = Math.max(...pts.map((p) => p.y)) * 1.15;
  const px = (f: number) => PAD + (f / XMAX) * (W - 2 * PAD);
  const py = (y: number) => H - 34 - (y / ymax) * (H - 70);
  const curve = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${px(p.f).toFixed(1)},${py(p.y).toFixed(1)}`).join(' ');
  const tail = pts.filter((p) => p.f >= crit);
  const tailPath = tail.length
    ? `M${px(crit).toFixed(1)},${py(0)} ` + tail.map((p) => `L${px(p.f).toFixed(1)},${py(p.y).toFixed(1)}`).join(' ') + ` L${px(XMAX)},${py(0)} Z`
    : '';
  return (
    <Panel tag="Section 3.9" title="The F-distribution and its critical region"
      intro="Under H₀, F follows this right-skewed curve. The shaded tail is the 5% rejection region — change the degrees of freedom.">
      <Range label="df₁ (between, k−1)" min={1} max={8} step={1} value={d1} onChange={setD1} />
      <Range label="df₂ (within, N−k)" min={5} max={60} step={1} value={d2} onChange={setD2} />
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', maxWidth: 560, display: 'block', margin: '0 auto' }} role="img" aria-label="F distribution curve">
        <motion.path animate={{ d: tailPath }} transition={EASE} fill="var(--ds-magenta)" opacity={0.45} />
        <motion.path animate={{ d: curve }} transition={EASE} fill="none" stroke="var(--ds-cyan)" strokeWidth={2.5} />
        <motion.line animate={{ x1: px(Math.min(crit, XMAX)), x2: px(Math.min(crit, XMAX)) }} transition={SPRING}
          y1={py(0)} y2={26} stroke="var(--ds-magenta)" strokeDasharray="5 4" strokeWidth={2} />
        <motion.text animate={{ x: px(Math.min(crit, XMAX)) }} transition={SPRING} y={18} textAnchor="middle"
          fill="var(--ds-magenta)" fontSize="12" fontWeight={700}>F crit = {crit.toFixed(2)}</motion.text>
        {[0, 1, 2, 3, 4, 5, 6].map((t) => (
          <text key={t} x={px(t)} y={H - 12} textAnchor="middle" fill="var(--ds-text-muted)" fontSize="10">{t}</text>
        ))}
        <text x={W - PAD} y={py(0) - 8} textAnchor="end" fill="var(--ds-text-muted)" fontSize="10">tail area = α = 0.05</text>
      </svg>
      <Note>Observed F beyond {crit.toFixed(2)} lands in the shaded 5% tail → reject H₀. More df₂ pulls the critical value down: more data, sharper test.</Note>
    </Panel>
  );
}

export function T39Mid3() {
  const [se, setSe] = useState(3);
  const groups = [
    { label: 'Control', mean: 70, color: 'var(--ds-cyan)' },
    { label: 'Method A', mean: 78, color: 'var(--ds-teal)' },
    { label: 'Method B', mean: 84, color: 'var(--ds-magenta)' },
  ];
  const half = 1.96 * se;
  const overlap = (a: number, b: number) => Math.abs(a - b) < 2 * half;
  const W = 520, H = 200, PAD = 46;
  const x = (v: number) => PAD + ((v - 50) / 55) * (W - 2 * PAD);
  return (
    <Panel tag="Section 3.9" title="Group means with 95% confidence whiskers"
      intro="Whiskers show mean ± 1.96·SE. Shrink the standard error and watch overlaps disappear as estimates sharpen.">
      <Range label="Standard error of each mean" min={1} max={8} step={0.5} value={se} onChange={setSe} fmt={(v) => v.toFixed(1)} />
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', maxWidth: 560, display: 'block', margin: '0 auto' }} role="img" aria-label="Group means with confidence intervals">
        {groups.map((g, i) => {
          const cy = 42 + i * 58;
          return (
            <g key={g.label}>
              <text x={4} y={cy + 4} fill="var(--ds-text-muted)" fontSize="11">{g.label}</text>
              <motion.line animate={{ x1: x(g.mean - half), x2: x(g.mean + half) }} transition={SPRING}
                y1={cy} y2={cy} stroke={g.color} strokeWidth={3} strokeLinecap="round" />
              <motion.line animate={{ x1: x(g.mean - half), x2: x(g.mean - half) }} transition={SPRING} y1={cy - 9} y2={cy + 9} stroke={g.color} strokeWidth={2.5} />
              <motion.line animate={{ x1: x(g.mean + half), x2: x(g.mean + half) }} transition={SPRING} y1={cy - 9} y2={cy + 9} stroke={g.color} strokeWidth={2.5} />
              <circle cx={x(g.mean)} cy={cy} r={6} fill={g.color} />
              <text x={x(g.mean)} y={cy - 16} textAnchor="middle" fill="var(--ds-text-primary)" fontSize="11" fontWeight={700}>{g.mean}</text>
            </g>
          );
        })}
      </svg>
      <Note>
        Control vs Method B: {overlap(70, 84) ? 'whiskers overlap — difference not yet clear.' : 'whiskers separated — difference looks real.'}
        {' '}Method A vs B: {overlap(78, 84) ? 'still overlapping.' : 'now separated.'}
        {' '}Overlap is a rough guide; Tukey HSD is the formal pairwise test.
      </Note>
    </Panel>
  );
}

export function T39Mid4() {
  const labels = ['A', 'B', 'C', 'D'];
  const means = [72, 78, 85, 81];
  const n = 12, msw = 36, qCrit = 3.78; // approx q(0.05, k=4, df=44)
  const hsd = qCrit * Math.sqrt(msw / n);
  const [pair, setPair] = useState<[number, number]>([0, 2]);
  const diff = Math.abs(means[pair[0]] - means[pair[1]]);
  const sig = diff > hsd;
  return (
    <Panel tag="Section 3.9" title="Post-hoc Tukey HSD: which pairs differ?"
      intro="ANOVA says “somewhere differs”. Click a pair cell: Tukey compares its gap with one honest threshold, HSD.">
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(5, minmax(52px, 1fr))`, gap: 4, maxWidth: 460, margin: '0 auto' }}>
        <div />
        {labels.map((l) => <div key={l} style={{ textAlign: 'center', fontWeight: 700, color: 'var(--ds-text-primary)' }}>{l}<div style={{ fontWeight: 400, fontSize: '0.75rem', color: 'var(--ds-text-muted)' }}>{means[labels.indexOf(l)]}</div></div>)}
        {labels.map((row, i) => (
          <React.Fragment key={row}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: 'var(--ds-text-primary)' }}>{row}</div>
            {labels.map((_, j) => {
              if (j <= i) return <div key={j} style={{ background: 'var(--cds-layer-02, rgba(127,127,127,.12))', borderRadius: 4, minHeight: 44 }} />;
              const d = Math.abs(means[i] - means[j]);
              const active = pair[0] === i && pair[1] === j;
              return (
                <motion.button key={j} whileTap={{ scale: 0.94 }} onClick={() => setPair([i, j])}
                  animate={{ scale: active ? 1.06 : 1 }}
                  style={{ minHeight: 44, borderRadius: 4, cursor: 'pointer', fontFamily: 'var(--ds-font-mono)', fontSize: '0.85rem',
                    border: `2px solid ${active ? 'var(--ds-cyan)' : 'transparent'}`,
                    background: d > hsd ? 'var(--ds-emerald)' : 'var(--cds-layer-02, rgba(127,127,127,.18))',
                    color: d > hsd ? '#0b1020' : 'var(--ds-text-secondary)', fontWeight: 700, transition: 'background .3s' }}>
                  {d}
                </motion.button>
              );
            })}
          </React.Fragment>
        ))}
      </div>
      <div style={{ fontFamily: 'var(--ds-font-mono)', fontSize: '0.85rem', color: 'var(--ds-text-primary)', marginTop: '0.9rem', textAlign: 'center' }}>
        HSD = q·√(MSW/n) = {qCrit}·√({msw}/{n}) ≈ {hsd.toFixed(2)} marks
      </div>
      <Bar pct={(diff / 16) * 100} color={sig ? 'var(--ds-emerald)' : 'var(--ds-amber)'}
        label={`|${labels[pair[0]]} − ${labels[pair[1]]}| gap vs HSD ${hsd.toFixed(1)}`} right={`${diff} marks`} />
      <Note color={sig ? 'var(--ds-emerald)' : 'var(--ds-amber)'}>
        {labels[pair[0]]} vs {labels[pair[1]]}: gap {diff} {sig ? '>' : '≤'} HSD {hsd.toFixed(1)} → {sig ? 'significant difference.' : 'not significant — could be noise.'}
        {' '}Green cells clear the same bar, keeping family-wise α at 5%.
      </Note>
    </Panel>
  );
}

export function T39Capstone() {
  return (
    <Panel tag="Section 3.9 · Check" type="purple" title="Read the ANOVA table"
      intro="Three batches, n = 10 each: SSB = 2000 (df 2), SSW = 972 (df 27), F = 27.8, p < 0.001. Answer from the table.">
      <Quiz questions={[
        { q: 'MSB and MSW are…', options: ['1000 and 36', '2000 and 972', '1000 and 972'], answer: 0,
          why: 'MSB = 2000/2 = 1000; MSW = 972/27 = 36. F = 1000/36 ≈ 27.8 ✓.' },
        { q: 'p < 0.001 means…', options: ['All three means differ', 'At least one mean differs', 'H₀ is certainly false'], answer: 1,
          why: 'ANOVA only proves at least one mean differs — Tukey HSD finds which pairs.' },
        { q: 'η² = SSB/SST equals…', options: ['0.67', '0.33', '2.06'], answer: 0,
          why: '2000/(2000+972) ≈ 0.67 — batch explains about 67% of mark variation.' },
      ]} />
    </Panel>
  );
}

export function T39Summary() {
  return (
    <Panel tag="Section 3.9 · Recap" type="green" title="ANOVA in one glance"
      intro="Tap each card to expand the idea; the chips below are the formulas worth memorising.">
      <SummaryCards
        cards={[
          { h: 'Why ANOVA?', b: 'Many t-tests inflate family-wise error: 1−(1−α)^comparisons. One F-test keeps α honest.' },
          { h: 'Signal vs noise', b: 'F = MSB/MSW. Big F means group means spread far beyond within-group scatter.' },
          { h: 'Decision', b: 'F beyond the critical value (or p < α) → reject H₀: at least one mean differs.' },
          { h: 'After ANOVA', b: 'Run Tukey HSD for pairs; report η² = SSB/SST as the effect size.' },
        ]}
        chips={['SST = SSB + SSW', 'F = MSB/MSW', 'df = (k−1, N−k)', 'η² = SSB/SST', 'HSD = q·√(MSW/n)']} />
    </Panel>
  );
}

/* ================= 3.10 Confidence Intervals & P-values ================= */

const Z: Record<number, number> = { 90: 1.645, 95: 1.96, 99: 2.576 };

export function T310Early1() {
  const [part, setPart] = useState<'point' | 'margin' | 'bounds'>('point');
  const est = 72, me = 4.2;
  const lo = est - me, hi = est + me;
  const x = (v: number) => ((v - 60) / 24) * 100;
  const info = {
    point: `Point estimate x̄ = ${est}: our single best guess for the true mean μ.`,
    margin: `Margin of error = z·(s/√n) = ${me}: how far sampling noise could plausibly push x̄ from μ.`,
    bounds: `Interval [${lo.toFixed(1)}, ${hi.toFixed(1)}]: the range of μ values compatible with the data.`,
  } as const;
  return (
    <Panel tag="Section 3.10" type="blue" title="Anatomy of a confidence interval"
      intro="An interval is a point estimate plus-or-minus a margin. Click each part to see its job.">
      <Btns value={part} onPick={setPart} options={[
        { v: 'point', label: 'Point estimate' }, { v: 'margin', label: 'Margin of error' }, { v: 'bounds', label: 'Bounds' }]} />
      <div style={{ position: 'relative', height: 84, margin: '0.5rem 0.5rem 0' }}>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 40, height: 2, background: 'var(--ds-border-subtle)' }} />
        <motion.div animate={{ left: `${x(lo)}%`, width: `${x(hi) - x(lo)}%`,
            background: part === 'margin' ? 'var(--ds-amber)' : 'var(--ds-cyan)' }} transition={SPRING}
          style={{ position: 'absolute', top: 33, height: 16, borderRadius: 8, opacity: part === 'point' ? 0.35 : 0.9 }} />
        {[lo, hi].map((b, i) => (
          <motion.div key={i} animate={{ left: `${x(b)}%`, scale: part === 'bounds' ? 1.5 : 1 }} transition={SPRING}
            style={{ position: 'absolute', top: 27, width: 4, height: 28, marginLeft: -2, borderRadius: 2, background: 'var(--ds-teal)' }} />
        ))}
        <motion.div animate={{ left: `${x(est)}%`, scale: part === 'point' ? 1.6 : 1 }} transition={SPRING}
          style={{ position: 'absolute', top: 33, width: 16, height: 16, marginLeft: -8, borderRadius: '50%', background: 'var(--ds-magenta)', border: '2px solid var(--ds-text-primary)' }} />
        <span style={{ position: 'absolute', left: `${x(lo)}%`, top: 62, transform: 'translateX(-50%)', fontFamily: 'var(--ds-font-mono)', fontSize: '0.8rem', color: 'var(--ds-text-secondary)' }}>{lo.toFixed(1)}</span>
        <span style={{ position: 'absolute', left: `${x(est)}%`, top: 2, transform: 'translateX(-50%)', fontFamily: 'var(--ds-font-mono)', fontSize: '0.85rem', fontWeight: 700, color: 'var(--ds-text-primary)' }}>x̄ = {est}</span>
        <span style={{ position: 'absolute', left: `${x(hi)}%`, top: 62, transform: 'translateX(-50%)', fontFamily: 'var(--ds-font-mono)', fontSize: '0.8rem', color: 'var(--ds-text-secondary)' }}>{hi.toFixed(1)}</span>
      </div>
      <Note>{info[part]}</Note>
    </Panel>
  );
}

export function T310Early2() {
  const [level, setLevel] = useState(95);
  const se = 2.14, est = 72;
  return (
    <Panel tag="Section 3.10" type="blue" title="Higher confidence means a wider net"
      intro="Same data, three confidence levels. Demanding more certainty forces the interval to widen — watch it stretch.">
      <Btns value={level} onPick={setLevel} options={[90, 95, 99].map((l) => ({ v: l, label: `${l}% (z=${Z[l]})` }))} />
      {[90, 95, 99].map((l) => {
        const me = Z[l] * se;
        const active = l === level;
        return (
          <div key={l} style={{ opacity: active ? 1 : 0.45, transition: 'opacity .3s' }}>
            <Bar pct={(me / (Z[99] * se)) * 100} color={active ? 'var(--ds-cyan)' : 'var(--ds-teal)'}
              label={`${l}% interval  [${(est - me).toFixed(1)}, ${(est + me).toFixed(1)}]`}
              right={`width ${(2 * me).toFixed(1)}`} />
          </div>
        );
      })}
      <Note>
        {level}% confidence: margin ±{(Z[level] * se).toFixed(2)}. In repeated sampling, {level}% of such intervals
        capture the true μ — the price of {level === 99 ? 'near-certainty is a much wider, less precise interval.' : 'this certainty is the width above.'}
      </Note>
    </Panel>
  );
}

export function T310Mid1() {
  const [n, setN] = useState(36);
  const [s, setS] = useState(12);
  const me = 1.96 * (s / Math.sqrt(n));
  const est = 72;
  const x = (v: number) => Math.max(0, Math.min(100, ((v - 58) / 28) * 100));
  return (
    <Panel tag="Section 3.10" type="blue" title="Margin-of-error explorer: ME = 1.96·s/√n"
      intro="More data shrinks the margin; noisier data inflates it. Move n and s — note the square root's diminishing returns.">
      <Range label="Sample size n" min={9} max={400} step={1} value={n} onChange={setN} />
      <Range label="Sample SD s" min={4} max={30} step={1} value={s} onChange={setS} />
      <div style={{ position: 'relative', height: 64, margin: '0.5rem' }}>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 30, height: 2, background: 'var(--ds-border-subtle)' }} />
        <motion.div animate={{ left: `${x(est - me)}%`, width: `${Math.max(1, x(est + me) - x(est - me))}%` }} transition={SPRING}
          style={{ position: 'absolute', top: 22, height: 18, borderRadius: 9, background: 'var(--ds-cyan)', opacity: 0.85 }} />
        <div style={{ position: 'absolute', left: `${x(est)}%`, top: 22, width: 4, height: 18, marginLeft: -2, background: 'var(--ds-magenta)' }} />
        <span style={{ position: 'absolute', left: '50%', top: 46, transform: 'translateX(-50%)', fontFamily: 'var(--ds-font-mono)', fontSize: '0.85rem', color: 'var(--ds-text-primary)' }}>
          95% CI [{(est - me).toFixed(2)}, {(est + me).toFixed(2)}]
        </span>
      </div>
      <Bar pct={(me / 12) * 100} color="var(--ds-amber)" label="Margin of error" right={`±${me.toFixed(2)}`} />
      <Note>Quadrupling n only halves ME (√n in the denominator). Halving s halves ME directly — cleaner measurement beats brute-force sampling.</Note>
    </Panel>
  );
}

export function T310Mid2() {
  const [logP, setLogP] = useState(-1.3);
  const p = Math.pow(10, logP);
  const alpha = 0.05;
  const verdict = p < 0.01 ? 'very strong evidence against H₀'
    : p < alpha ? 'significant at α = 0.05 — reject H₀'
    : p < 0.1 ? 'borderline — suggestive, not conclusive'
    : 'weak evidence — data are compatible with H₀';
  const color = p < alpha ? 'var(--ds-emerald)' : p < 0.1 ? 'var(--ds-amber)' : 'var(--ds-magenta)';
  return (
    <Panel tag="Section 3.10" type="blue" title="The p-value evidence scale"
      intro="Slide p across orders of magnitude. The marker crossing α = 0.05 flips the decision — but evidence is a continuum.">
      <Range label="p-value (log scale)" min={-4} max={-0.05} step={0.05} value={logP} onChange={setLogP}
        fmt={() => (p < 0.001 ? p.toExponential(1) : p.toFixed(3))} />
      <div style={{ position: 'relative', height: 30, borderRadius: 4, overflow: 'hidden',
        background: 'linear-gradient(90deg, var(--ds-emerald), var(--ds-amber) 68%, var(--ds-magenta))' }}>
        <div style={{ position: 'absolute', left: `${((Math.log10(alpha) + 4) / 3.95) * 100}%`, top: 0, bottom: 0, width: 3, background: '#0b1020' }} />
        <motion.div animate={{ left: `${((logP + 4) / 3.95) * 100}%` }} transition={SPRING}
          style={{ position: 'absolute', top: 2, width: 10, height: 26, marginLeft: -5, borderRadius: 3, background: 'var(--ds-text-primary)', border: '2px solid #0b1020' }} />
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--ds-text-muted)', fontFamily: 'var(--ds-font-mono)', marginTop: 4 }}>
        <span>p = 0.0001</span><span>α = 0.05 ▲</span><span>p ≈ 0.9</span>
      </div>
      <Note color={color}>p = {p < 0.001 ? p.toExponential(2) : p.toFixed(3)} → {verdict}. Remember: p is P(data this extreme | H₀ true), not P(H₀ true).</Note>
    </Panel>
  );
}

export function T310Mid3() {
  const [mu0, setMu0] = useState(68);
  const lo = 67.8, hi = 76.2, est = 72;
  const inside = mu0 >= lo && mu0 <= hi;
  const x = (v: number) => ((v - 60) / 24) * 100;
  return (
    <Panel tag="Section 3.10" type="blue" title="CI ↔ hypothesis test duality"
      intro="Drag the null value μ₀ along the axis. The moment it exits the 95% interval, the two-sided test rejects at α = 0.05.">
      <Range label="Null value μ₀" min={61} max={83} step={0.2} value={mu0} onChange={setMu0} fmt={(v) => v.toFixed(1)} />
      <div style={{ position: 'relative', height: 86, margin: '0.5rem' }}>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 42, height: 2, background: 'var(--ds-border-subtle)' }} />
        <motion.div animate={{ background: inside ? 'var(--ds-teal)' : 'var(--ds-magenta)' }} transition={EASE}
          style={{ position: 'absolute', left: `${x(lo)}%`, width: `${x(hi) - x(lo)}%`, top: 34, height: 18, borderRadius: 9, opacity: 0.9 }} />
        <div style={{ position: 'absolute', left: `${x(est)}%`, top: 34, width: 4, height: 18, marginLeft: -2, background: 'var(--ds-text-primary)' }} />
        <motion.div animate={{ left: `${x(mu0)}%` }} transition={SPRING}
          style={{ position: 'absolute', top: 8, transform: 'translateX(-50%)', textAlign: 'center' }}>
          <div style={{ fontFamily: 'var(--ds-font-mono)', fontSize: '0.8rem', fontWeight: 700, color: inside ? 'var(--ds-teal)' : 'var(--ds-magenta)' }}>μ₀={mu0.toFixed(1)}</div>
          <div style={{ width: 3, height: 22, margin: '2px auto 0', background: inside ? 'var(--ds-teal)' : 'var(--ds-magenta)' }} />
        </motion.div>
        <span style={{ position: 'absolute', left: `${x(lo)}%`, top: 60, transform: 'translateX(-50%)', fontFamily: 'var(--ds-font-mono)', fontSize: '0.78rem', color: 'var(--ds-text-muted)' }}>{lo}</span>
        <span style={{ position: 'absolute', left: `${x(hi)}%`, top: 60, transform: 'translateX(-50%)', fontFamily: 'var(--ds-font-mono)', fontSize: '0.78rem', color: 'var(--ds-text-muted)' }}>{hi}</span>
      </div>
      <Note color={inside ? 'var(--ds-teal)' : 'var(--ds-magenta)'}>
        {inside
          ? `μ₀ = ${mu0.toFixed(1)} lies inside [${lo}, ${hi}] → fail to reject H₀: μ = ${mu0.toFixed(1)} at α = 0.05 (p > 0.05).`
          : `μ₀ = ${mu0.toFixed(1)} lies outside [${lo}, ${hi}] → reject H₀: μ = ${mu0.toFixed(1)} at α = 0.05 (p < 0.05).`}
      </Note>
    </Panel>
  );
}

export function T310Mid4() {
  const [target, setTarget] = useState(2);
  const s = 12, z = 1.96;
  const nReq = Math.ceil(Math.pow((z * s) / target, 2));
  const curve = [6, 4, 3, 2, 1.5, 1, 0.5].map((e) => ({ e, n: Math.ceil(Math.pow((z * s) / e, 2)) }));
  const maxN = curve[curve.length - 1].n;
  return (
    <Panel tag="Section 3.10" type="blue" title="Planning sample size: n = (z·s/E)²"
      intro="Halving your target margin E quadruples the required n. Drag E and watch the cost explode.">
      <Range label="Target margin E (s = 12, 95%)" min={0.5} max={6} step={0.25} value={target} onChange={setTarget} fmt={(v) => `±${v.toFixed(2)}`} />
      {curve.map(({ e, n }) => (
        <div key={e} style={{ opacity: Math.abs(e - target) < 0.3 ? 1 : 0.5, transition: 'opacity .3s' }}>
          <Bar pct={(Math.log10(n) / Math.log10(maxN)) * 100}
            color={Math.abs(e - target) < 0.3 ? 'var(--ds-cyan)' : 'var(--ds-teal)'}
            label={`E = ±${e}`} right={`n = ${n}`} />
        </div>
      ))}
      <Note>For E = ±{target.toFixed(2)} you need n = ({z}·{s}/{target.toFixed(2)})² ≈ <strong>{nReq}</strong> observations. Precision is bought quadratically — budget for it before collecting data.</Note>
    </Panel>
  );
}

export function T310Capstone() {
  return (
    <Panel tag="Section 3.10 · Check" type="purple" title="Interpretation traps"
      intro="A 95% CI for mean marks is [67.8, 76.2], and a test gives p = 0.03. Which statements survive scrutiny?">
      <Quiz questions={[
        { q: '“There is a 95% probability μ is in [67.8, 76.2].”', options: ['True', 'False'], answer: 1,
          why: 'μ is fixed, the interval is random. 95% of intervals built this way capture μ — this one either does or does not.' },
        { q: '“p = 0.03 means H₀ has a 3% chance of being true.”', options: ['True', 'False'], answer: 1,
          why: 'p = P(data this extreme | H₀). It never gives P(H₀ | data).' },
        { q: 'Testing H₀: μ = 65 at α = 0.05…', options: ['Reject H₀', 'Fail to reject'], answer: 0,
          why: '65 lies outside [67.8, 76.2], so by CI–test duality p < 0.05 → reject.' },
      ]} />
    </Panel>
  );
}

export function T310Summary() {
  return (
    <Panel tag="Section 3.10 · Recap" type="green" title="Intervals & p-values in one glance"
      intro="Tap each card; keep the chips as your formula sheet for this topic.">
      <SummaryCards
        cards={[
          { h: 'CI anatomy', b: 'Estimate ± z·(s/√n). Width grows with confidence and s, shrinks with √n.' },
          { h: 'Correct reading', b: '95% of such intervals capture μ. Never “95% probability μ is inside this one”.' },
          { h: 'p-value', b: 'P(data this extreme | H₀). Small p = data clash with H₀; compare with α.' },
          { h: 'Duality', b: 'μ₀ outside the 95% CI ⟺ two-sided p < 0.05. Two views, one decision.' },
        ]}
        chips={['CI = x̄ ± z·s/√n', 'ME ∝ 1/√n', 'n = (z·s/E)²', 'p < α ⇒ reject H₀', 'z: 1.645 / 1.96 / 2.576']} />
    </Panel>
  );
}

/* ================= 3.11 Statistical Modelling ================= */

export function T311Early1() {
  const [goal, setGoal] = useState<'describe' | 'predict' | 'infer'>('predict');
  const cards = {
    describe: { h: 'Descriptive', ex: 'Clustering, PCA, summary models', q: '“What patterns are in this data?”', out: 'Structure & summaries' },
    predict: { h: 'Predictive', ex: 'Regression, random forests, neural nets', q: '“What will happen for new cases?”', out: 'Accuracy on unseen data' },
    infer: { h: 'Inferential', ex: 'ANOVA, CIs, hypothesis tests', q: '“Is this effect real, and how big?”', out: 'Estimates ± uncertainty' },
  } as const;
  const c = cards[goal];
  return (
    <Panel tag="Section 3.11" type="magenta" title="Pick the goal, pick the model family"
      intro="Modelling starts with the question, not the algorithm. Choose a goal and see which family answers it.">
      <Btns value={goal} onPick={setGoal} color="var(--ds-magenta)" options={[
        { v: 'describe', label: 'Understand structure' },
        { v: 'predict', label: 'Forecast new cases' },
        { v: 'infer', label: 'Test an effect' }]} />
      <AnimatePresence mode="wait">
        <motion.div key={goal} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={EASE}
          style={{ padding: '1rem', borderRadius: 4, border: '1px solid var(--ds-magenta)', background: 'var(--cds-layer-02, transparent)' }}>
          <div style={{ fontWeight: 700, fontSize: '1.05rem', color: 'var(--ds-magenta)' }}>{c.h} modelling</div>
          <div style={{ color: 'var(--ds-text-primary)', margin: '0.4rem 0', fontStyle: 'italic' }}>{c.q}</div>
          <div style={{ color: 'var(--ds-text-secondary)', fontSize: '0.9rem' }}>Examples: {c.ex}</div>
          <div style={{ color: 'var(--ds-text-secondary)', fontSize: '0.9rem' }}>Judged by: {c.out}</div>
        </motion.div>
      </AnimatePresence>
      <Note>Same dataset, three different questions — a great predictor may say nothing about causes, and a clean inference may predict poorly.</Note>
    </Panel>
  );
}

export function T311Early2() {
  const [train, setTrain] = useState(70);
  const [val, setVal] = useState(15);
  const test = Math.max(0, 100 - train - val);
  const leak = test < 10 || val < 5;
  const parts = [
    { label: 'Train', pct: train, color: 'var(--ds-cyan)', job: 'fit parameters' },
    { label: 'Validation', pct: val, color: 'var(--ds-amber)', job: 'tune choices' },
    { label: 'Test', pct: test, color: 'var(--ds-emerald)', job: 'final honest score' },
  ];
  return (
    <Panel tag="Section 3.11" type="magenta" title="Train / validation / test split"
      intro="Each slice has one job. Drag the ratios — starve the test set and your final score stops being trustworthy.">
      <Range label="Train %" min={40} max={90} step={5} value={train} onChange={(v) => setTrain(Math.min(v, 100 - val))} fmt={(v) => `${v}%`} />
      <Range label="Validation %" min={0} max={40} step={5} value={val} onChange={(v) => setVal(Math.min(v, 100 - train))} fmt={(v) => `${v}%`} />
      <div style={{ display: 'flex', height: 40, borderRadius: 4, overflow: 'hidden', border: '1px solid var(--ds-border-subtle)' }}>
        {parts.map((p) => (
          <motion.div key={p.label} animate={{ width: `${p.pct}%` }} transition={SPRING}
            style={{ background: p.color, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0b1020', fontWeight: 700, fontSize: '0.78rem', overflow: 'hidden', whiteSpace: 'nowrap' }}>
            {p.pct >= 10 ? `${p.label} ${p.pct}%` : ''}
          </motion.div>
        ))}
      </div>
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '0.6rem', fontSize: '0.82rem', color: 'var(--ds-text-secondary)' }}>
        {parts.map((p) => <span key={p.label}><span style={{ color: p.color }}>■</span> {p.label}: {p.job}</span>)}
      </div>
      <Note color={leak ? 'var(--ds-magenta)' : 'var(--ds-emerald)'}>
        {leak
          ? `⚠ Test is only ${test}%${val < 5 ? ' and validation is nearly empty' : ''}: tuning on test data leaks it — the “final” score becomes optimistic fiction.`
          : 'Healthy split: tune on validation, touch test once at the end for an unbiased estimate.'}
      </Note>
    </Panel>
  );
}

const FIT_PTS: [number, number][] = [[0.08, 0.72], [0.2, 0.55], [0.32, 0.46], [0.45, 0.4], [0.55, 0.38], [0.66, 0.42], [0.78, 0.52], [0.9, 0.68]];
export function T311Mid1() {
  const [fit, setFit] = useState<'under' | 'good' | 'over'>('good');
  const W = 520, H = 240, PAD = 40;
  const px = (v: number) => PAD + v * (W - 2 * PAD);
  const py = (v: number) => H - 34 - v * (H - 64);
  const curve = useMemo(() => {
    const f = fit === 'under' ? () => 0.52
      : fit === 'good' ? (x: number) => 0.38 + 1.5 * (x - 0.52) ** 2
      : (x: number) => 0.38 + 1.5 * (x - 0.52) ** 2 + 0.14 * Math.sin(x * 34);
    return Array.from({ length: 61 }, (_, i) => {
      const x = i / 60;
      return `${i === 0 ? 'M' : 'L'}${px(x).toFixed(1)},${py(Math.max(0.05, Math.min(0.95, f(x)))).toFixed(1)}`;
    }).join(' ');
  }, [fit]);
  const info = {
    under: 'Underfit: a flat line misses the curve — high bias, poor everywhere.',
    good: 'Good fit: captures the real U-shape, ignores the jitter — generalises.',
    over: 'Overfit: chases every noise wiggle — great on train, poor on new data (high variance).',
  } as const;
  return (
    <Panel tag="Section 3.11" type="magenta" title="Underfit, good fit, overfit"
      intro="Same points, three flexibilities. Watch the curve morph from too stiff to too wiggly.">
      <Btns value={fit} onPick={setFit} color="var(--ds-magenta)" options={[
        { v: 'under', label: 'Underfit (degree 0)' },
        { v: 'good', label: 'Good fit (degree 2)' },
        { v: 'over', label: 'Overfit (degree 12)' }]} />
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', maxWidth: 560, display: 'block', margin: '0 auto' }} role="img" aria-label="Model fit curves">
        <motion.path animate={{ d: curve }} transition={{ duration: 0.6, ease: 'easeInOut' }} fill="none"
          stroke={fit === 'good' ? 'var(--ds-emerald)' : 'var(--ds-magenta)'} strokeWidth={2.5} />
        {FIT_PTS.map(([x, y], i) => (
          <motion.circle key={i} cx={px(x)} cy={py(y)} r={5.5} fill="var(--ds-cyan)"
            initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} />
        ))}
      </svg>
      <Note color={fit === 'good' ? 'var(--ds-emerald)' : 'var(--ds-amber)'}>{info[fit]}</Note>
    </Panel>
  );
}

const RESID: Record<string, { pts: [number, number][]; diag: string }> = {
  random: {
    pts: [[0.1, 0.55], [0.22, 0.42], [0.34, 0.6], [0.46, 0.45], [0.58, 0.57], [0.7, 0.43], [0.82, 0.56], [0.92, 0.47]],
    diag: 'Random cloud around zero: assumptions look fine — the model captured the pattern.',
  },
  funnel: {
    pts: [[0.08, 0.5], [0.2, 0.47], [0.34, 0.55], [0.48, 0.38], [0.6, 0.64], [0.72, 0.3], [0.84, 0.72], [0.94, 0.24]],
    diag: 'Funnel shape: variance grows with fitted value (heteroscedasticity) — try a log transform or weighted fit.',
  },
  curve: {
    pts: [[0.08, 0.68], [0.2, 0.58], [0.34, 0.44], [0.48, 0.36], [0.6, 0.38], [0.72, 0.46], [0.84, 0.58], [0.94, 0.7]],
    diag: 'U-shaped pattern: the model misses curvature — add a quadratic term or a more flexible model.',
  },
};
export function T311Mid2() {
  const [kind, setKind] = useState<'random' | 'funnel' | 'curve'>('random');
  const W = 520, H = 220, PAD = 40;
  const px = (v: number) => PAD + v * (W - 2 * PAD);
  const py = (v: number) => H - 34 - v * (H - 64);
  return (
    <Panel tag="Section 3.11" type="magenta" title="Residual pattern gallery"
      intro="Residuals should look like boring noise. Switch patterns and watch the same points rearrange into a diagnosis.">
      <Btns value={kind} onPick={setKind} color="var(--ds-magenta)" options={[
        { v: 'random', label: 'Random cloud' }, { v: 'funnel', label: 'Funnel' }, { v: 'curve', label: 'Curve' }]} />
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', maxWidth: 560, display: 'block', margin: '0 auto' }} role="img" aria-label="Residual plot">
        <line x1={PAD} y1={py(0.5)} x2={W - PAD} y2={py(0.5)} stroke="var(--ds-text-muted)" strokeDasharray="6 4" />
        <text x={W - PAD} y={py(0.5) - 8} textAnchor="end" fill="var(--ds-text-muted)" fontSize="10">residual = 0</text>
        {RESID[kind].pts.map(([x, y], i) => (
          <motion.circle key={i} r={6} fill={kind === 'random' ? 'var(--ds-emerald)' : 'var(--ds-amber)'}
            animate={{ cx: px(x), cy: py(y) }} transition={{ ...SPRING, delay: i * 0.03 }} />
        ))}
        <text x={W / 2} y={H - 8} textAnchor="middle" fill="var(--ds-text-muted)" fontSize="10">fitted value →</text>
      </svg>
      <Note color={kind === 'random' ? 'var(--ds-emerald)' : 'var(--ds-amber)'}>{RESID[kind].diag}</Note>
    </Panel>
  );
}

export function T311Mid3() {
  const [task, setTask] = useState<'reg' | 'clf' | 'rare'>('reg');
  const data = {
    reg: { h: 'Predicting a number (marks, price)', metrics: [['RMSE', 'typical error size, punishes big misses', 82], ['MAE', 'typical absolute error, robust to outliers', 68], ['R²', 'share of variance explained, 0–1', 74]] as [string, string, number][] },
    clf: { h: 'Balanced classification (pass/fail)', metrics: [['Accuracy', 'share correct — fine when classes balance', 78], ['F1', 'harmonic mean of precision & recall', 70], ['ROC-AUC', 'ranking quality across thresholds', 84]] as [string, string, number][] },
    rare: { h: 'Rare event (fraud, disease)', metrics: [['Accuracy', '⚠ 99% by always saying “no” — useless', 99], ['F1', 'balances catching cases vs false alarms', 62], ['Recall', 'share of true cases caught', 88]] as [string, string, number][] },
  } as const;
  const d = data[task];
  return (
    <Panel tag="Section 3.11" type="magenta" title="Choose the metric that matches the task"
      intro="A metric is a definition of “good”. Pick a task — notice how accuracy lies when the event is rare.">
      <Btns value={task} onPick={setTask} color="var(--ds-magenta)" options={[
        { v: 'reg', label: 'Regression' }, { v: 'clf', label: 'Balanced classes' }, { v: 'rare', label: 'Rare event' }]} />
      <div style={{ fontWeight: 600, color: 'var(--ds-text-primary)', marginBottom: '0.7rem' }}>{d.h}</div>
      <AnimatePresence mode="wait">
        <motion.div key={task} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={EASE}>
          {d.metrics.map(([name, desc, score]) => (
            <Bar key={name} pct={score} color={name === 'Accuracy' && task === 'rare' ? 'var(--ds-magenta)' : 'var(--ds-teal)'}
              label={`${name} — ${desc}`} right={task === 'reg' && name !== 'R²' ? `${(100 - score) / 4}` : `${score}%`} />
          ))}
        </motion.div>
      </AnimatePresence>
      <Note>{task === 'rare'
        ? 'With 1% fraud, “always legit” scores 99% accuracy and catches nothing. Judge with F1/recall instead.'
        : task === 'reg'
          ? 'Report RMSE/MAE in the units of y, and R² for explained variance — never accuracy for numbers.'
          : 'Accuracy is honest here because classes balance; F1 adds precision/recall balance.'}</Note>
    </Panel>
  );
}

export function T311Mid4() {
  const items = [
    { h: 'Linearity', check: 'Residuals vs fitted: no curve?', fix: 'Add polynomial terms / transform x.' },
    { h: 'Independence', check: 'Residuals uncorrelated (no time pattern)?', fix: 'Use time-series / clustered methods.' },
    { h: 'Normality of residuals', check: 'Q–Q plot roughly straight?', fix: 'Transform y, or rely on large n (CLT).' },
    { h: 'Equal variance', check: 'No funnel in residual plot?', fix: 'Log-transform y or weighted regression.' },
    { h: 'No leakage', check: 'Features known before the outcome?', fix: 'Drop post-outcome columns; split by time.' },
  ];
  const [open, setOpen] = useState(0);
  const [done, setDone] = useState<boolean[]>(items.map(() => false));
  return (
    <Panel tag="Section 3.11" type="magenta" title="Assumptions checklist: check, then fix"
      intro="Click an assumption to see how to check it and what to do when it fails. Tick each one off.">
      {items.map((it, i) => (
        <motion.div key={it.h} layout style={{ border: `1px solid ${open === i ? 'var(--ds-magenta)' : 'var(--ds-border-subtle)'}`, borderRadius: 4, marginBottom: 6, overflow: 'hidden', transition: 'border-color .3s' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '0.65rem 0.9rem' }}>
            <motion.button whileTap={{ scale: 0.85 }} aria-label={`Mark ${it.h} checked`}
              onClick={() => setDone(done.map((d, j) => (j === i ? !d : d)))}
              animate={{ background: done[i] ? 'var(--ds-emerald)' : 'transparent' }}
              style={{ width: 22, height: 22, borderRadius: 4, border: '1px solid var(--ds-border-subtle)', cursor: 'pointer', color: '#0b1020', fontWeight: 800 }}>
              {done[i] ? '✓' : ''}
            </motion.button>
            <button onClick={() => setOpen(i)} style={{ background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', flex: 1,
              color: 'var(--ds-text-primary)', fontWeight: 600, fontSize: '0.92rem', textDecoration: done[i] ? 'line-through' : 'none' }}>
              {it.h}
            </button>
          </div>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                style={{ overflow: 'hidden', padding: '0 0.9rem 0.8rem 2.9rem', fontSize: '0.87rem', lineHeight: 1.5 }}>
                <div style={{ color: 'var(--ds-cyan)' }}>Check: {it.check}</div>
                <div style={{ color: 'var(--ds-amber)' }}>Fix: {it.fix}</div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      ))}
      <Bar pct={(done.filter(Boolean).length / items.length) * 100} color="var(--ds-emerald)"
        label="Assumptions verified" right={`${done.filter(Boolean).length}/${items.length}`} />
    </Panel>
  );
}

export function T311Capstone() {
  return (
    <Panel tag="Section 3.11 · Check" type="purple" title="Diagnose the model"
      intro="Train R² = 0.99, test R² = 0.61, residuals funnel out, and a feature was recorded after the outcome. Diagnose it.">
      <Quiz questions={[
        { q: 'Train ≫ test performance means…', options: ['Underfitting', 'Overfitting', 'Perfect model'], answer: 1,
          why: 'Memorised train noise (high variance). Simplify, regularise, or get more data.' },
        { q: 'The funnel-shaped residuals indicate…', options: ['Heteroscedasticity', 'Normality', 'Independence'], answer: 0,
          why: 'Variance grows with fitted value — transform y or use weighted regression.' },
        { q: 'A post-outcome feature is…', options: ['Feature engineering', 'Data leakage', 'Regularisation'], answer: 1,
          why: 'Leakage inflates scores and collapses in production, where that feature will not exist yet.' },
      ]} />
    </Panel>
  );
}

export function T311Summary() {
  const steps = ['Question', 'Data & split', 'Fit', 'Diagnose', 'Evaluate', 'Communicate'];
  const [step, setStep] = useState(0);
  const detail = [
    'Describe, predict, or infer? The goal chooses the model family and metric.',
    'Clean data; split train/validation/test before touching anything; guard against leakage.',
    'Start simple (baseline), then add flexibility only while validation improves.',
    'Residual plots, assumptions checklist, train-vs-test gap for overfitting.',
    'Score once on the untouched test set with the metric that matches the task.',
    'Report effect sizes with intervals, limits, and what the model cannot claim.',
  ];
  return (
    <Panel tag="Section 3.11 · Recap" type="green" title="The modelling pipeline"
      intro="Walk the pipeline step by step — each stage protects the next from a specific failure.">
      <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', marginBottom: '1rem' }}>
        {steps.map((s, i) => (
          <React.Fragment key={s}>
            <motion.button whileTap={{ scale: 0.95 }} onClick={() => setStep(i)}
              animate={{ background: i <= step ? 'var(--ds-emerald)' : 'transparent', color: i <= step ? '#0b1020' : 'var(--ds-text-secondary)' }}
              transition={EASE}
              style={{ padding: '7px 12px', borderRadius: 999, cursor: 'pointer', fontSize: '0.82rem', fontWeight: 700,
                border: `1px solid ${i <= step ? 'var(--ds-emerald)' : 'var(--ds-border-subtle)'}` }}>
              {i + 1}. {s}
            </motion.button>
            {i < steps.length - 1 && <span style={{ alignSelf: 'center', color: 'var(--ds-text-muted)' }}>→</span>}
          </React.Fragment>
        ))}
      </div>
      <div style={{ height: 8, borderRadius: 4, background: 'var(--cds-layer-02, rgba(127,127,127,.18))', overflow: 'hidden', marginBottom: '0.9rem' }}>
        <motion.div animate={{ width: `${((step + 1) / steps.length) * 100}%` }} transition={SPRING}
          style={{ height: '100%', background: 'var(--ds-emerald)' }} />
      </div>
      <AnimatePresence mode="wait">
        <motion.p key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={EASE}
          style={{ color: 'var(--ds-text-primary)', lineHeight: 1.55, margin: 0, fontSize: '0.95rem' }}>
          <strong style={{ color: 'var(--ds-emerald)' }}>{steps[step]}:</strong> {detail[step]}
        </motion.p>
      </AnimatePresence>
      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: '1rem' }}>
        {['goal → family → metric', 'test set: touch once', 'bias² + variance', 'residuals = diagnosis'].map((chip) => (
          <span key={chip} style={{ fontFamily: 'var(--ds-font-mono)', fontSize: '0.78rem', padding: '4px 10px', borderRadius: 999, border: '1px solid var(--ds-teal)', color: 'var(--ds-teal)' }}>{chip}</span>
        ))}
      </div>
    </Panel>
  );
}
