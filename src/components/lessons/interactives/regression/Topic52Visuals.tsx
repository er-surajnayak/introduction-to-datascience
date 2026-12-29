'use client';

/**
 * Topic52Visuals — teaching interactives for Topic 5.2 (Multiple Linear
 * Regression & Matrix Form). Every number is computed live from the lesson
 * dataset: hours [1..6], practice [0,1,1,2,3,3], marks [52..76],
 * β = [46.909, 4.500, 0.705], R² = 0.9975, VIF = 17.50.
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
  mono: 'var(--ds-font-mono)',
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

function BtnRow<T extends string | number>({ options, value, onPick, label }: {
  options: Array<{ v: T; label: string }>; value: T; onPick: (v: T) => void; label?: string;
}) {
  return (
    <div role="group" aria-label={label} style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: '0.9rem' }}>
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

function Matrix({ rows, highlightCol = -1, dimCols = [] }: {
  rows: Array<Array<string | number>>; highlightCol?: number; dimCols?: number[];
}) {
  return (
    <div role="img" aria-label={`Matrix ${rows.map((r) => r.join(' ')).join('; ')}`}
      style={{ display: 'inline-grid', gridTemplateColumns: `repeat(${rows[0].length}, minmax(52px, auto))`,
        gap: 4, background: C.layer, border: `1px solid ${C.border}`, borderRadius: 8, padding: 10 }}>
      {rows.map((row, i) => row.map((v, j) => (
        <motion.span key={`${i}-${j}`} layout transition={spring}
          animate={{ opacity: dimCols.includes(j) ? 0.18 : 1, scale: j === highlightCol ? 1.08 : 1 }}
          style={{ fontFamily: C.mono, fontSize: '0.85rem', textAlign: 'center', padding: '4px 6px', borderRadius: 4,
            background: j === highlightCol ? C.cyan : 'transparent',
            color: j === highlightCol ? '#0b1220' : C.text, fontWeight: j === highlightCol ? 700 : 400 }}>
          {v}
        </motion.span>
      )))}
    </div>
  );
}

/* ---------- lesson data (verified) ---------- */

const HOURS = [1, 2, 3, 4, 5, 6];
const PRACTICE = [0, 1, 1, 2, 3, 3];
const MARKS = [52, 56, 61, 66, 72, 76];
const BETA = [46.90909091, 4.5, 0.70454545];
const f1 = (v: number) => v.toFixed(1);
const f2 = (v: number) => v.toFixed(2);
const f3 = (v: number) => v.toFixed(3);
const predict = (x1: number, x2: number) => BETA[0] + BETA[1] * x1 + BETA[2] * x2;

/* ================= Early: the plane + partial effects ================= */

export function T52Early1() {
  const [x1, setX1] = useState(4);
  const [x2, setX2] = useState(2);
  const [moved, setMoved] = useState<'x1' | 'x2'>('x1');
  const yhat = predict(x1, x2);
  const W = 560, H = 230, pad = 38;
  const sx = (v: number) => pad + (v / 7) * (W - 2 * pad);
  const sy = (v: number) => H - pad - ((v - 40) / 50) * (H - 2 * pad);
  const line = (practice: number) =>
    `M${sx(0)},${sy(predict(0, practice))} L${sx(7)},${sy(predict(7, practice))}`;
  return (
    <Panel tag="5.2 · The plane" title="Slide One Feature, Tape the Other: Partial Effects"
      intro="ŷ = 46.909 + 4.500·hours + 0.705·practice. Each line is the plane sliced at a fixed practice count — parallel lines, slope 4.5.">
      <SliderRow label="x₁ study hours" value={x1} min={0} max={7} step={0.5}
        onChange={(v) => { setX1(v); setMoved('x1'); }} fmt={(v) => `${f1(v)} h`} />
      <SliderRow label="x₂ practice tests" value={x2} min={0} max={3} step={0.5}
        onChange={(v) => { setX2(v); setMoved('x2'); }} fmt={(v) => f1(v)} />
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Parallel prediction lines for each practice-test count, with the current student marked"
        style={{ width: '100%', display: 'block', background: C.layer, border: `1px solid ${C.border}`, borderRadius: 8 }}>
        {[0, 1, 2, 3].map((p) => (
          <g key={p}>
            <motion.path animate={{ d: line(p), opacity: Math.abs(p - x2) < 0.26 ? 1 : 0.3 }} transition={spring}
              fill="none" stroke={p === Math.round(x2) ? C.cyan : C.muted} strokeWidth={p === Math.round(x2) ? 3 : 1.6} />
            <text x={sx(7) - 4} y={sy(predict(7, p)) - 5} fill={C.muted} fontSize={10} textAnchor="end" fontFamily={C.mono}>
              practice = {p}
            </text>
          </g>
        ))}
        {HOURS.map((h, i) => (
          <circle key={i} cx={sx(h)} cy={sy(MARKS[i])} r={4} fill={C.amber} opacity={0.75} stroke="#fff" strokeWidth={0.7} />
        ))}
        <motion.circle animate={{ cx: sx(x1), cy: sy(yhat) }} transition={spring} r={9}
          fill={C.magenta} stroke="#fff" strokeWidth={2} />
        <text x={pad} y={H - 8} fill={C.muted} fontSize={10}>study hours →</text>
        <text x={8} y={16} fill={C.muted} fontSize={10}>marks ↑</text>
      </svg>
      <div style={{ marginTop: 10 }}>
        <Bar label="Predicted marks ŷ" pct={(yhat / 90) * 100} color={C.magenta} display={f3(yhat)} />
        <Bar label="From hours: 4.500 × x₁" pct={((BETA[1] * x1) / 90) * 100} color={C.cyan} display={f2(BETA[1] * x1)} />
        <Bar label="From practice: 0.705 × x₂" pct={((BETA[2] * x2) / 90) * 100} color={C.teal} display={f2(BETA[2] * x2)} />
      </div>
      <Swap k={moved}>
        <Note color={moved === 'x1' ? C.cyan : C.teal}>
          {moved === 'x1'
            ? <>You moved <strong>hours</strong> while practice stayed taped at {f1(x2)} — sliding along one line. That slope, +4.5 marks/hour, is exactly β₁, the partial effect.</>
            : <>You moved <strong>practice</strong> while hours stayed taped at {f1(x1)} — hopping between parallel lines. Each hop adds only β₂ = +0.705 marks, because hours already claimed the shared credit.</>}
        </Note>
      </Swap>
    </Panel>
  );
}

export function T52Early2() {
  const [card, setCard] = useState<'b0' | 'b1' | 'b2'>('b1');
  const cards = {
    b0: { name: 'β₀ = 46.909 — intercept', color: C.amber,
      right: 'Predicted marks when hours = 0 AND practice = 0.',
      wrong: '“Every student starts at 46.9 marks.” No student sits at (0, 0) — it is where the plane crosses the axis, often pure extrapolation.',
      calc: 'ŷ(0, 0) = 46.909 + 0 + 0 = 46.909' },
    b1: { name: 'β₁ = +4.500 — hours', color: C.cyan,
      right: '+1 study hour, practice tests held fixed → +4.5 predicted marks.',
      wrong: '“Hours cause +4.5 marks.” Partial association in this model ≠ proven causation.',
      calc: 'ŷ(5, 2) − ŷ(4, 2) = 70.818 − 66.318 = +4.500' },
    b2: { name: 'β₂ = +0.705 — practice', color: C.teal,
      right: '+1 practice test, study hours held fixed → +0.705 predicted marks.',
      wrong: '“Practice barely matters.” Alone it predicts marks strongly — hours already absorbed the shared signal (r = 0.971).',
      calc: 'ŷ(4, 3) − ŷ(4, 2) = 67.023 − 66.318 = +0.705' },
  } as const;
  const c = cards[card];
  return (
    <Panel tag="5.2 · Interpretation" title="Read Each Coefficient Card — Right Way and Trap Way"
      intro="Same three numbers, two readings each. The trap reading is the one that ends up in reports.">
      <BtnRow label="Choose a coefficient" options={[
        { v: 'b0' as const, label: 'β₀ intercept' },
        { v: 'b1' as const, label: 'β₁ hours' },
        { v: 'b2' as const, label: 'β₂ practice' },
      ]} value={card} onPick={setCard} />
      <Swap k={card}>
        <div style={{ background: C.layer, border: `1px solid ${C.border}`, borderTop: `4px solid ${c.color}`, borderRadius: 8, padding: '1rem' }}>
          <div style={{ fontWeight: 700, marginBottom: 8 }}>{c.name}</div>
          <p style={{ margin: '0 0 6px', fontSize: '0.88rem', color: C.sub }}><strong style={{ color: C.emerald }}>✓ Say:</strong> {c.right}</p>
          <p style={{ margin: '0 0 6px', fontSize: '0.88rem', color: C.sub }}><strong style={{ color: C.magenta }}>✗ Trap:</strong> {c.wrong}</p>
          <p style={{ margin: 0, fontFamily: C.mono, fontSize: '0.85rem', color: C.text }}>{c.calc}</p>
        </div>
      </Swap>
      <Note>Every partial reading carries the same silent clause: <em>“holding the other features fixed, in this model, on this data.”</em></Note>
    </Panel>
  );
}

/* ================= Mid: design matrix + normal equation ================= */

export function T52Mid1() {
  const [stage, setStage] = useState(3);
  const [row, setRow] = useState(4);
  const cols = ['1 (for β₀)', 'hours x₁', 'practice x₂'];
  const shown = Math.min(stage, 3);
  const r = row - 1;
  const terms = [BETA[0], BETA[1] * HOURS[r], BETA[2] * PRACTICE[r]];
  return (
    <Panel tag="5.2 · Design matrix" title="Assemble X Column by Column, Then Multiply Xβ Row by Row"
      intro="X is 6×3: six students, three coefficients. The ones column exists so β₀ rides the same machinery.">
      <BtnRow label="Assemble the design matrix" options={[
        { v: 1, label: '1 · ones column' },
        { v: 2, label: '2 · + hours' },
        { v: 3, label: '3 · + practice = X' },
      ]} value={stage} onPick={setStage} />
      <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'flex-start' }}>
        <div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 84px)', gap: 4, marginBottom: 4 }}>
            {cols.map((label, j) => (
              <motion.span key={label} animate={{ opacity: j < shown ? 1 : 0.2 }} transition={spring}
                style={{ fontSize: '0.72rem', textAlign: 'center', color: j === 0 ? C.amber : j === 1 ? C.cyan : C.teal, fontWeight: 700 }}>
                {label}
              </motion.span>
            ))}
          </div>
          <div role="img" aria-label="Design matrix X, 6 rows by 3 columns"
            style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 84px)', gap: 4, background: C.layer, border: `1px solid ${C.border}`, borderRadius: 8, padding: 10 }}>
            {HOURS.map((h, i) => [1, h, PRACTICE[i]].map((v, j) => (
              <motion.span key={`${i}-${j}`} transition={spring}
                animate={{ opacity: j < shown ? 1 : 0.12, scale: i === r && stage === 3 ? 1.1 : 1 }}
                style={{ fontFamily: C.mono, textAlign: 'center', padding: '5px 0', borderRadius: 4,
                  background: i === r && stage === 3 ? C.magenta : 'transparent',
                  color: i === r && stage === 3 ? '#fff' : C.text,
                  fontWeight: i === r && stage === 3 ? 700 : 400 }}>
                {v}
              </motion.span>
            )))}
          </div>
          <div style={{ fontSize: '0.78rem', color: C.muted, marginTop: 6, fontFamily: C.mono }}>
            X: n × p = 6 × 3 · β: 3 × 1 · ŷ = Xβ: 6 × 1
          </div>
        </div>
        <div style={{ flex: 1, minWidth: 230 }}>
          <SliderRow label="Student row to multiply" value={row} min={1} max={6} step={1}
            onChange={setRow} fmt={(v) => `row ${v}`} />
          <Swap k={row}>
            <div style={{ fontFamily: C.mono, fontSize: '0.86rem', lineHeight: 1.9, color: C.text }}>
              ŷ{row} = 1×{f3(BETA[0])} + {HOURS[r]}×{f3(BETA[1])} + {PRACTICE[r]}×{f3(BETA[2])}<br />
              &nbsp;&nbsp;&nbsp;= {f2(terms[0])} + {f2(terms[1])} + {f2(terms[2])} = <strong style={{ color: C.magenta }}>{f3(predict(HOURS[r], PRACTICE[r]))}</strong><br />
              actual y{row} = {MARKS[r]} · residual = {f3(MARKS[r] - predict(HOURS[r], PRACTICE[r]))}
            </div>
          </Swap>
          <Note color={stage === 3 ? C.emerald : C.amber}>
            {stage < 3
              ? 'Keep assembling — without all three columns there is no β to multiply yet.'
              : 'One row dotted with β = one prediction. Stack all six rows and that is ŷ = Xβ.'}
          </Note>
        </div>
      </div>
    </Panel>
  );
}

export function T52Mid2() {
  const [step, setStep] = useState(0);
  const steps = [
    { label: 'X (6×3)', title: 'Start: the design matrix', color: C.cyan,
      rows: HOURS.map((h, i) => [1, h, PRACTICE[i]]),
      note: 'Six students, three columns (ones, hours, practice). OLS must pick the β making Xβ closest to y = [52, 56, 61, 66, 72, 76].' },
    { label: 'XᵀX (3×3)', title: 'Compress: feature overlaps', color: C.teal,
      rows: [[6, 21, 10], [21, 91, 46], [10, 46, 24]],
      note: 'XᵀX summarises how columns overlap. The 46 (hours·practice) is large because the features move together — remember it when VIF arrives.' },
    { label: '(XᵀX)⁻¹', title: 'Invert: undo the overlap', color: C.amber,
      rows: [[1.5455, -1, 1.2727], [-1, 1, -1.5], [1.2727, -1.5, 2.3864]],
      note: 'The inverse exists (det(XᵀX) = 44 ≠ 0) — barely. Near-duplicate columns would blow these entries up and destabilise β.' },
    { label: 'Xᵀy (3×1)', title: 'Align: features vs marks', color: C.magenta,
      rows: [[383], [1427], [693]],
      note: 'Xᵀy measures each column’s alignment with marks: Σy = 383, Σhours·y = 1427, Σpractice·y = 693.' },
    { label: 'β = (XᵀX)⁻¹Xᵀy', title: 'Solve: the exact OLS optimum', color: C.emerald,
      rows: [[f3(BETA[0])], [f3(BETA[1])], [f3(BETA[2])]],
      note: 'β = [46.909, 4.500, 0.705] — identical to sklearn. Predictions [51.409 … 76.023], R² = 0.9975. Gradient = 0, no iteration needed.' },
  ];
  const s = steps[step];
  return (
    <Panel tag="5.2 · Normal equation" title="The Pipeline: X → XᵀX → Inverse → Xᵀy → β"
      intro="Step through the closed-form solve with the real matrices. Each stage shrinks 6 students into 3 numbers.">
      <BtnRow label="Normal equation step" options={steps.map((st, i) => ({ v: i, label: st.label }))}
        value={step} onPick={setStep} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', marginBottom: 12 }} aria-hidden>
        {steps.map((st, i) => (
          <React.Fragment key={st.label}>
            <motion.span animate={{ scale: i === step ? 1.15 : 1, opacity: i <= step ? 1 : 0.35 }} transition={spring}
              style={{ fontFamily: C.mono, fontSize: '0.8rem', padding: '5px 10px', borderRadius: 999,
                background: i === step ? st.color : C.layer, color: i === step ? '#0b1220' : C.sub,
                border: `1px solid ${C.border}`, fontWeight: i === step ? 700 : 400 }}>
              {st.label}
            </motion.span>
            {i < steps.length - 1 && <span style={{ color: C.muted }}>→</span>}
          </React.Fragment>
        ))}
      </div>
      <Swap k={step}>
        <div>
          <div style={{ fontWeight: 600, marginBottom: 8, color: s.color }}>{s.title}</div>
          <Matrix rows={s.rows} />
          <Note color={s.color}>{s.note}</Note>
        </div>
      </Swap>
    </Panel>
  );
}

/* ================= Main lab: multicollinearity ================= */

export function T52MainLab() {
  const [r, setR] = useState(0.971);
  const vif = 1 / (1 - r * r);
  const seInflation = Math.sqrt(vif);
  // Illustrative seesaw: as r→1 the credit split swings ± around the fitted pair.
  const swing = Math.min(6, (vif - 1) / 3);
  const b1 = BETA[1] + swing;
  const b2 = BETA[2] - swing * 0.8;
  const tilt = Math.max(-24, Math.min(24, swing * 5));
  const zone = vif > 10 ? C.magenta : vif > 5 ? C.amber : C.emerald;
  return (
    <Panel tag="5.2 · Main lab · Multicollinearity" title="Push r → 1 and Watch VIF Explode and β Seesaw"
      intro="Our features correlate at r = 0.971. Slide r and watch VIF = 1/(1 − r²) — the denominator is the whole story.">
      <SliderRow label="corr(hours, practice) = r" value={r} min={0} max={0.99} step={0.001}
        onChange={setR} fmt={(v) => f3(v)} />
      <BtnRow label="Correlation presets" options={[
        { v: 0.3, label: 'r = 0.30 independent-ish' },
        { v: 0.8, label: 'r = 0.80 strong' },
        { v: 0.971, label: 'r = 0.971 our data' },
        { v: 0.99, label: 'r = 0.99 near-duplicate' },
      ]} value={r} onPick={setR} />
      <Bar label="VIF = 1/(1 − r²)  (5 = investigate, 10 = severe)" pct={(vif / 50) * 100} color={zone} display={f2(vif)} />
      <Bar label="Coefficient standard-error inflation √VIF" pct={(seInflation / 8) * 100} color={C.amber} display={`×${f2(seInflation)}`} />
      <svg viewBox="0 0 560 130" role="img" aria-label="Coefficient seesaw: beta one and beta two swing in opposite directions as correlation rises"
        style={{ width: '100%', display: 'block', background: C.layer, border: `1px solid ${C.border}`, borderRadius: 8 }}>
        <motion.g animate={{ rotate: tilt }} transition={spring} style={{ originX: '280px', originY: '78px' }}>
          <line x1={90} y1={78} x2={470} y2={78} stroke={C.muted} strokeWidth={4} strokeLinecap="round" />
          <circle cx={110} cy={62} r={17} fill={C.cyan} />
          <circle cx={450} cy={62} r={17} fill={C.teal} />
          <text x={110} y={67} fill="#0b1220" fontSize={12} fontWeight={700} textAnchor="middle">β₁</text>
          <text x={450} y={67} fill="#0b1220" fontSize={12} fontWeight={700} textAnchor="middle">β₂</text>
        </motion.g>
        <polygon points="262,118 298,118 280,84" fill={C.amber} />
        <text x={110} y={122} fill={C.cyan} fontSize={12} textAnchor="middle" fontFamily={C.mono}>β₁ ≈ {f2(b1)}</text>
        <text x={450} y={122} fill={C.teal} fontSize={12} textAnchor="middle" fontFamily={C.mono}>β₂ ≈ {f2(b2)}</text>
      </svg>
      <Swap k={vif > 10 ? 'severe' : vif > 5 ? 'warn' : 'ok'}>
        <Note color={zone}>
          {vif > 10 && <>VIF = {f2(vif)} &gt; 10: <strong>severe</strong>. The seesaw tilts — tiny data changes swing β₁ up and β₂ down (or flip signs), yet ŷ barely moves because the pair still sums to the same plane along the data pattern. Our data lives here: VIF = 17.50 with R² = 0.9975.</>}
          {vif > 5 && vif <= 10 && <>VIF = {f2(vif)}: investigate. Coefficient errors are ×{f2(seInflation)} wider than with uncorrelated features — interpret βs cautiously.</>}
          {vif <= 5 && <>VIF = {f2(vif)}: tame. The seesaw is level — each feature carries mostly its own signal, so partial effects are stable and readable.</>}
        </Note>
      </Swap>
    </Panel>
  );
}

/* ================= Mid 3–4: adjusted R² + singular ================= */

export function T52Mid3() {
  const [junk, setJunk] = useState(0);
  const n = 24;
  const r2 = Math.min(0.93, 0.9 + 0.004 * junk);
  const p = 2 + junk;
  const adj = 1 - (1 - r2) * (n - 1) / (n - p - 1);
  const zoom = (v: number) => ((v - 0.84) / 0.1) * 100;
  return (
    <Panel tag="5.2 · Adjusted R²" title="Add Useless Features: R² Smiles, Adjusted R² Charges Rent"
      intro="Illustrative n = 24 model, R² = 0.900 with 2 real features. Each junk feature adds a flattering +0.004 to R².">
      <SliderRow label="Useless features added" value={junk} min={0} max={10} step={1}
        onChange={setJunk} fmt={(v) => `+${v} (p = ${2 + v})`} />
      <Bar label="R² (never falls in-sample)" pct={zoom(r2)} color={C.cyan} display={f3(r2)} />
      <Bar label="Adjusted R² = 1 − (1−R²)(n−1)/(n−p−1)" pct={zoom(adj)}
        color={adj >= 0.8913 ? C.emerald : C.magenta} display={f3(adj)} />
      <div style={{ fontSize: '0.75rem', color: C.muted }}>Bars zoomed to 0.84–0.94 so the small moves are visible. Our lesson fit: R² = 0.9975, adjusted = 0.9958.</div>
      <Swap k={junk === 0 ? 'base' : adj < 0.8913 ? 'down' : 'up'}>
        <Note color={junk === 0 ? C.cyan : adj < 0.8913 ? C.magenta : C.amber}>
          {junk === 0 && 'Baseline: R² = 0.900, adjusted R² = 0.891 — the gap is the rent for p = 2 features.'}
          {junk > 0 && adj >= 0.8913 && 'R² rose on junk alone. Adjusted R² is roughly holding — the rent nearly cancels the flattery.'}
          {junk > 0 && adj < 0.8913 && 'Adjusted R² has fallen below baseline while R² kept “improving”. That divergence is your junk-feature detector.'}
        </Note>
      </Swap>
    </Panel>
  );
}

export function T52Mid4() {
  const [dup, setDup] = useState(false);
  const det = dup ? 0 : 44;
  return (
    <Panel tag="5.2 · Singular matrix" title="Duplicate a Column and the Inverse Dies"
      intro="Add x₃ = 2·hours (“minutes-ish twin”). Now infinitely many β give identical predictions — det(XᵀX) → 0.">
      <BtnRow label="Toggle duplicate column" options={[
        { v: 0, label: 'X = [1, hours, practice]' },
        { v: 1, label: 'X = [1, hours, practice, 2·hours] ⚠' },
      ]} value={dup ? 1 : 0} onPick={(v) => setDup(v === 1)} />
      <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'flex-start' }}>
        <Matrix highlightCol={dup ? 3 : -1}
          rows={HOURS.map((h, i) => dup ? [1, h, PRACTICE[i], 2 * h] : [1, h, PRACTICE[i]])} />
        <div style={{ flex: 1, minWidth: 230 }}>
          <Bar label="det(XᵀX)" pct={(det / 44) * 100} color={dup ? C.magenta : C.emerald} display={dup ? '0 — singular!' : '44'} />
          <Swap k={dup ? 'dup' : 'ok'}>
            <div style={{ fontFamily: C.mono, fontSize: '0.85rem', lineHeight: 1.8, color: C.text }}>
              {dup ? (
                <>β = [46.909, 4.500, 0.705, 0] ✓<br />β = [46.909, 0, 0.705, 2.250] ✓<br />β = [46.909, 9.000, 0.705, −2.250] ✓<br />same ŷ, no unique answer</>
              ) : (
                <>β = [46.909, 4.500, 0.705]<br />unique optimum, inverse exists</>
              )}
            </div>
          </Swap>
        </div>
      </div>
      <Swap k={dup ? 'd' : 'o'}>
        <Note color={dup ? C.magenta : C.emerald}>
          {dup
            ? 'x₃ is an exact combination of hours, so (XᵀX)⁻¹ does not exist. Same trap: all k dummies + intercept. Fix: drop the redundant column, or regularise (Ridge, later).'
            : 'No column is a combination of the others: XᵀX is invertible and β is unique. Near-duplicates are the soft version — that was VIF = 17.50.'}
        </Note>
      </Swap>
    </Panel>
  );
}

/* ================= Post-code: solver scaling ================= */

export function T52PostCode() {
  const [p, setP] = useState(1000);
  const n = 10000, iters = 1000;
  const olsOps = p ** 3;
  const gdOps = iters * n * p;
  const logBar = (ops: number) => (Math.log10(ops) / 16) * 100;
  const fmtOps = (ops: number) => ops >= 1e12 ? `${(ops / 1e12).toFixed(1)}×10¹²`
    : ops >= 1e9 ? `${(ops / 1e9).toFixed(1)}×10⁹` : `${(ops / 1e6).toFixed(1)}×10⁶`;
  return (
    <Panel tag="5.2 · After the code · Solvers" title="Closed Form vs Gradient Descent as p Grows"
      intro={`Illustrative operation counts, n = ${n.toLocaleString()} rows: normal equation ~p³ vs gradient descent ~${iters} steps × n × p.`}>
      <BtnRow label="Number of features p" options={[10, 100, 1000, 10000, 100000].map((v) => ({
        v, label: `p = ${v.toLocaleString()}`,
      }))} value={p} onPick={setP} />
      <Bar label="Normal equation (XᵀX)⁻¹  ~ p³" pct={logBar(olsOps)}
        color={olsOps <= gdOps ? C.emerald : C.magenta} display={`${fmtOps(olsOps)} ops`} />
      <Bar label={`Gradient descent  ~ ${iters}·n·p`} pct={logBar(gdOps)}
        color={gdOps < olsOps ? C.emerald : C.amber} display={`${fmtOps(gdOps)} ops`} />
      <div style={{ fontSize: '0.75rem', color: C.muted }}>Log-scale bars. Memory tells the same story: XᵀX alone needs p² numbers.</div>
      <Swap k={p}>
        <Note color={olsOps <= gdOps ? C.emerald : C.magenta}>
          {p <= 1000 && <>p = {p.toLocaleString()}: closed form wins — exact answer in one solve, which is why sklearn LinearRegression uses a direct (SVD) solver here.</>}
          {p > 1000 && <>p = {p.toLocaleString()}: p³ explodes and the p×p matrix may not even fit in memory. Gradient descent’s per-step n·p cost scales — that is Topic 5.4’s job.</>}
        </Note>
      </Swap>
    </Panel>
  );
}

/* ================= Capstone + summary ================= */

export function T52Capstone() {
  const [choice, setChoice] = useState<'none' | 'trust' | 'fix' | 'more'>('none');
  const feedback = {
    trust: { color: C.magenta, text: '✗ R² = 0.9975 certifies predictions, not the credit split. With VIF = 17.50, β₂ = 0.705 could swing or flip on next term’s data — you would be reporting noise as insight.' },
    fix: { color: C.emerald, text: '✓ Correct. For explanation, tame the overlap first: merge/drop one feature or regularise, re-check VIF, and validate. Keep both only if the job is pure prediction inside the same pattern.' },
    more: { color: C.amber, text: '✗ More correlated features make XᵀX closer to singular, not less. Adjusted R² and VIF would both worsen; the credit split gets murkier.' },
    none: { color: C.cyan, text: 'Pick an action — the principal wants to know whether to fund practice-test sessions.' },
  } as const;
  return (
    <Panel tag="5.2 · Capstone" title="Diagnose: R² = 0.9975, VIF = 17.50, β = [46.909, 4.500, 0.705]"
      intro="The principal asks: “Practice tests only add 0.705 marks — should we cancel them?” What do you do?">
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 12 }}>
        {[
          { label: 'R²', value: '0.9975', color: C.emerald },
          { label: 'adjusted R²', value: '0.9958', color: C.teal },
          { label: 'VIF (both)', value: '17.50', color: C.magenta },
          { label: 'corr(hours, practice)', value: '0.971', color: C.amber },
        ].map((s) => (
          <motion.div key={s.label} whileHover={{ scale: 1.04 }} transition={spring}
            style={{ background: C.layer, border: `1px solid ${C.border}`, borderTop: `3px solid ${s.color}`, borderRadius: 8, padding: '8px 14px' }}>
            <div style={{ fontSize: '0.72rem', color: C.muted }}>{s.label}</div>
            <div style={{ fontFamily: C.mono, fontWeight: 700, color: s.color }}>{s.value}</div>
          </motion.div>
        ))}
      </div>
      <BtnRow label="Choose your action" options={[
        { v: 'trust' as const, label: 'Trust β₂: cancel practice tests' },
        { v: 'fix' as const, label: 'Fix overlap first: merge/drop/regularise, re-check VIF' },
        { v: 'more' as const, label: 'Add more study-habit features' },
      ]} value={choice} onPick={setChoice} />
      <Swap k={choice}>
        <Note color={feedback[choice].color}>{feedback[choice].text}</Note>
      </Swap>
    </Panel>
  );
}

export function T52Summary() {
  const [active, setActive] = useState(0);
  const chain = [
    { label: 'Plane', color: C.cyan, text: 'ŷ = 46.909 + 4.500·hours + 0.705·practice — each β a partial effect, others held fixed.' },
    { label: 'Matrix X', color: C.teal, text: 'Design matrix 6×3 with a ones column; ŷ = Xβ predicts everyone at once.' },
    { label: 'Normal eq.', color: C.amber, text: 'β = (XᵀX)⁻¹Xᵀy — exact OLS optimum; dies when XᵀX is singular (duplicates, dummy trap).' },
    { label: 'VIF check', color: C.magenta, text: 'VIF = 1/(1 − Rj²) = 17.50 here: predictions shine (R² = 0.9975), coefficient credit wobbles.' },
    { label: 'Solver', color: C.emerald, text: 'Closed form ~p³ for modest p; gradient descent ~n·p/step when p explodes. Next: 5.3 scaling.' },
  ];
  return (
    <Panel tag="5.2 · Summary" title="The Whole Topic in One Chain"
      intro="Tap each link. If you can narrate this chain with the numbers, you own Topic 5.2.">
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', marginBottom: 12 }}>
        {chain.map((c, i) => (
          <React.Fragment key={c.label}>
            <motion.button whileTap={{ scale: 0.95 }} onClick={() => setActive(i)} aria-pressed={active === i}
              animate={{ scale: active === i ? 1.12 : 1 }} transition={spring}
              style={{ padding: '7px 14px', borderRadius: 999, cursor: 'pointer', fontSize: '0.82rem',
                background: active === i ? c.color : C.layer, color: active === i ? '#0b1220' : C.text,
                border: `1px solid ${active === i ? c.color : C.border}`, fontWeight: active === i ? 700 : 400 }}>
              {c.label}
            </motion.button>
            {i < chain.length - 1 && <span style={{ color: C.muted }} aria-hidden>→</span>}
          </React.Fragment>
        ))}
      </div>
      <Swap k={active}>
        <Note color={chain[active].color}>{chain[active].text}</Note>
      </Swap>
      <div style={{ marginTop: 12 }}>
        <Bar label="R² — prediction quality" pct={99.75} color={C.emerald} display="0.9975" />
        <Bar label="VIF — coefficient stability risk (÷50 scale)" pct={(17.5 / 50) * 100} color={C.magenta} display="17.50" />
      </div>
    </Panel>
  );
}
