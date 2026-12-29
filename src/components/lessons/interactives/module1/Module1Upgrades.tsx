'use client';

/**
 * Animated framer-motion teaching visual blocks for Module 1 (Topics 1.1–1.7).
 * Uses only theme CSS variables defined in carbon-theme.scss for dark & light parity.
 */
import React, { useEffect, useState } from 'react';
import { Tag } from '@carbon/react';
import { AnimatePresence, motion } from 'framer-motion';

const C = {
  cyan: 'var(--ds-cyan)',
  blue: 'var(--ds-blue)',
  teal: 'var(--ds-teal)',
  purple: 'var(--ds-purple)',
  amber: 'var(--ds-amber)',
  emerald: 'var(--ds-emerald)',
  text: 'var(--ds-text-primary)',
  sub: 'var(--ds-text-secondary)',
  muted: 'var(--ds-text-muted)',
  border: 'var(--ds-border-subtle)',
  layer: 'var(--ds-bg-core)',
  surface: 'var(--ds-bg-surface)',
  mono: 'var(--ds-font-mono)',
};

const spring = { type: 'spring' as const, stiffness: 170, damping: 24 };

function Panel({ tag, title, intro, badge, children }: {
  tag: string; title: string; intro: string; badge?: string; children: React.ReactNode;
}) {
  return (
    <motion.section
      initial={{ opacity: 1, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.3 }}
      className="ds-glass-panel"
      style={{
        background: C.surface,
        border: `1px solid ${C.border}`,
        borderRadius: 10,
        padding: '1.25rem',
        marginTop: '1.25rem',
        marginBottom: '1.25rem',
        color: C.text,
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 6 }}>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
          <Tag type="cyan" size="sm">{tag}</Tag>
          <span style={{ fontWeight: 600, fontSize: '0.95rem', color: C.text }}>{title}</span>
        </div>
        {badge && <span style={{ fontSize: '0.72rem', fontFamily: C.mono, color: C.muted }}>{badge}</span>}
      </div>
      <p style={{ color: C.sub, fontSize: '0.86rem', lineHeight: 1.5, margin: '0 0 0.85rem' }}>{intro}</p>
      {children}
    </motion.section>
  );
}

function BtnRow<T extends string | number>({ options, value, onPick, accent = C.cyan }: {
  options: Array<{ v: T; label: string }>; value: T; onPick: (v: T) => void; accent?: string;
}) {
  return (
    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: '0.85rem' }}>
      {options.map((o) => {
        const active = value === o.v;
        return (
          <motion.button key={String(o.v)} whileTap={{ scale: 0.96 }} onClick={() => onPick(o.v)}
            style={{
              padding: '6px 12px', borderRadius: 999, cursor: 'pointer', fontSize: '0.78rem',
              border: `1px solid ${active ? accent : C.border}`,
              background: active ? accent : C.layer, color: active ? '#0b1220' : C.text,
              fontWeight: active ? 700 : 400, transition: 'background 0.2s, color 0.2s, border-color 0.2s',
            }}>
            {o.label}
          </motion.button>
        );
      })}
    </div>
  );
}

function Bar({ label, pct, color, display }: { label: string; pct: number; color: string; display: string }) {
  return (
    <div style={{ marginBottom: 8 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: C.sub, marginBottom: 3 }}>
        <span>{label}</span><span style={{ fontFamily: C.mono, color: C.text }}>{display}</span>
      </div>
      <div style={{ height: 12, background: C.layer, border: `1px solid ${C.border}`, borderRadius: 4, overflow: 'hidden' }}>
        <motion.div animate={{ width: `${Math.max(0, Math.min(100, pct))}%` }} transition={spring}
          style={{ height: '100%', background: color, borderRadius: 4 }} />
      </div>
    </div>
  );
}

function Swap({ k, children }: { k: string | number; children: React.ReactNode }) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div key={k} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }}>
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

function Note({ children, color = C.cyan }: { children: React.ReactNode; color?: string }) {
  return (
    <div style={{ background: C.layer, borderLeft: `3px solid ${color}`, borderRadius: 4, padding: '0.65rem 0.85rem', fontSize: '0.82rem', color: C.sub, lineHeight: 1.5, marginTop: '0.7rem' }}>
      {children}
    </div>
  );
}

/* ==================== TOPIC 1.1 (+4 VISUAL BLOCKS -> 10) ==================== */
export function Topic11VisualSuite() {
  const [tier, setTier] = useState(0);
  const [mathSkill, setMathSkill] = useState(75);
  const [maturity, setMaturity] = useState<'desc' | 'diag' | 'pred' | 'presc'>('pred');
  const [sampleN, setSampleN] = useState(30);

  const tiers = [
    { name: '1. Data', ex: '[78, 85, 32, 91, 64]', desc: 'Raw unorganized exam marks.', color: C.muted },
    { name: '2. Information', ex: 'Class mean = 70.0, min = 32', desc: 'Aggregated & contextualized facts.', color: C.cyan },
    { name: '3. Insight', ex: 'Attendance < 60% drops mean by 24 pts', desc: 'Pattern explaining WHY scores moved.', color: C.teal },
    { name: '4. Decision', ex: 'Trigger early mentor check-in at week 4', desc: 'Actionable intervention creating value.', color: C.emerald },
  ];

  const maturityInfo = {
    desc: { q: 'What happened?', ex: 'Monthly churn was 4.2%.', color: C.cyan },
    diag: { q: 'Why did it happen?', ex: 'Churn spiked after price hike on basic tier.', color: C.teal },
    pred: { q: 'What will happen?', ex: 'These 140 users have >70% churn risk.', color: C.purple },
    presc: { q: 'What should we do?', ex: 'Offer targeted 15% retention credit.', color: C.emerald },
  }[maturity];

  const stderr = 15 / Math.sqrt(sampleN);
  const profile = mathSkill < 40 ? 'Engineering / BI Focus (Watch statistical validity!)' : mathSkill > 80 ? 'Research / ML Scientist Profile' : 'Balanced Full-Stack Data Scientist';

  return (
    <>
      <Panel tag="1.1.7 • Animated Pyramid" title="From Raw Data to Real Decisions" intro="Click each layer to climb from meaningless numbers to measurable impact.">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 8 }}>
          {tiers.map((t, i) => (
            <motion.button key={t.name} onClick={() => setTier(i)} animate={{ scale: i === tier ? 1.03 : 1, opacity: i <= tier ? 1 : 0.45 }} transition={spring}
              style={{ textAlign: 'left', padding: '0.7rem', borderRadius: 6, background: C.layer, border: `2px solid ${i === tier ? t.color : C.border}`, cursor: 'pointer', color: C.text }}>
              <div style={{ fontWeight: 700, fontSize: '0.82rem', color: t.color }}>{t.name}</div>
              <div style={{ fontSize: '0.72rem', fontFamily: C.mono, color: C.text, marginTop: 4 }}>{t.ex}</div>
            </motion.button>
          ))}
        </div>
        <Note color={tiers[tier].color}>{tiers[tier].desc}</Note>
      </Panel>

      <Panel tag="1.1.8 • Balance Slider" title="Data Science Skill Balance" intro="Slide quantitative rigor to see how the intersection of Math, CS, and Domain shifts your role.">
        <label style={{ display: 'block', marginBottom: 8, fontSize: '0.82rem', color: C.sub }}>
          Math &amp; Statistics Weight: <strong style={{ color: C.cyan, fontFamily: C.mono }}>{mathSkill}%</strong>
          <input type="range" min={10} max={95} value={mathSkill} onChange={(e) => setMathSkill(Number(e.target.value))} style={{ width: '100%', accentColor: C.cyan, marginTop: 4 }} />
        </label>
        <Bar label="Statistics & Inference" pct={mathSkill} color={C.cyan} display={`${mathSkill}%`} />
        <Bar label="Software & Pipelines" pct={100 - mathSkill * 0.4} color={C.teal} display={`${Math.round(100 - mathSkill * 0.4)}%`} />
        <Note>{profile}</Note>
      </Panel>

      <Panel tag="1.1.9 • Maturity Ladder" title="Four Types of Analytics" intro="Switch tiers to see how business questions evolve from hindsight to foresight.">
        <BtnRow options={[{ v: 'desc', label: 'Descriptive' }, { v: 'diag', label: 'Diagnostic' }, { v: 'pred', label: 'Predictive' }, { v: 'presc', label: 'Prescriptive' }]} value={maturity} onPick={setMaturity} accent={maturityInfo.color} />
        <Swap k={maturity}>
          <Note color={maturityInfo.color}><strong>{maturityInfo.q}</strong> — {maturityInfo.ex}</Note>
        </Swap>
      </Panel>

      <Panel tag="1.1.10 • Intuition" title="Why Sample Size Stabilizes Conclusions (σ / √n)" intro="Slide sample size n to watch estimation noise collapse by the square-root law.">
        <label style={{ display: 'block', marginBottom: 8, fontSize: '0.82rem', color: C.sub }}>
          Sample Size n = <strong style={{ color: C.emerald, fontFamily: C.mono }}>{sampleN}</strong>
          <input type="range" min={5} max={400} step={5} value={sampleN} onChange={(e) => setSampleN(Number(e.target.value))} style={{ width: '100%', accentColor: C.emerald, marginTop: 4 }} />
        </label>
        <Bar label="Standard Error of the Mean (σ = 15)" pct={(stderr / 7) * 100} color={C.emerald} display={`±${stderr.toFixed(2)} pts`} />
      </Panel>
    </>
  );
}

/* ==================== TOPIC 1.2 (+5 VISUAL BLOCKS -> 10) ==================== */
export function Topic12VisualSuite() {
  const roles = ['DE', 'DA', 'DS', 'MLE'] as const;
  const [role, setRole] = useState<typeof roles[number]>('DS');
  const [handoff, setHandoff] = useState(0);
  const [myth, setMyth] = useState(0);
  const [layer, setLayer] = useState<'ingest' | 'store' | 'eda' | 'model'>('eda');

  const skills: Record<typeof roles[number], [string, number, string][]> = {
    DE: [['SQL & ETL', 95, C.cyan], ['Python', 80, C.teal], ['Stats', 35, C.purple], ['Cloud/Infra', 92, C.amber]],
    DA: [['SQL & ETL', 85, C.cyan], ['Python', 55, C.teal], ['Stats', 60, C.purple], ['BI Dashboards', 95, C.emerald]],
    DS: [['SQL & ETL', 65, C.cyan], ['Python', 90, C.teal], ['Stats', 95, C.purple], ['ML Modeling', 88, C.emerald]],
    MLE: [['SQL & ETL', 60, C.cyan], ['Python', 95, C.teal], ['Stats', 70, C.purple], ['MLOps/Deploy', 96, C.amber]],
  };

  const myths = [
    { q: 'Myth: Data Scientists spend 90% of time training neural nets.', a: 'Fact: ~60–80% goes into cleaning, joining, and validating data.' },
    { q: 'Myth: Data Analysts and Data Scientists do the same job.', a: 'Fact: Analysts explain historical KPIs; Scientists build predictive experiments.' },
    { q: 'Myth: You need a PhD to enter Data Engineering or Analytics.', a: 'Fact: Strong SQL, Python, and systems thinking matter most.' },
  ];

  const tools = {
    ingest: 'Requests, Kafka, Airflow, Fivetran — pull streams and batches reliably.',
    store: 'PostgreSQL, BigQuery, Snowflake, S3/Parquet — structured & lake storage.',
    eda: 'Pandas, NumPy, Matplotlib, Seaborn, Jupyter — uncover patterns & bugs.',
    model: 'Scikit-Learn, XGBoost, PyTorch, MLflow — train, evaluate & ship.',
  }[layer];

  return (
    <>
      <Panel tag="1.2.6 • Handoff Flow" title="Animated Team Handoff Pipeline" intro="Step through how a single feature flows across four specialized roles.">
        <BtnRow options={[{ v: 0, label: '1. DE Ingests' }, { v: 1, label: '2. DA Explores' }, { v: 2, label: '3. DS Models' }, { v: 3, label: '4. MLE Ships' }]} value={handoff} onPick={setHandoff} />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 6 }}>
          {['Raw → Clean Table', 'KPI Dashboard', 'Validated Model', 'Live API Endpoint'].map((step, i) => (
            <motion.div key={step} animate={{ opacity: i <= handoff ? 1 : 0.3, scale: i === handoff ? 1.03 : 1 }} transition={spring}
              style={{ padding: '0.6rem', borderRadius: 6, background: C.layer, border: `2px solid ${i === handoff ? C.cyan : C.border}`, fontSize: '0.74rem', textAlign: 'center', fontFamily: C.mono }}>
              {step}
            </motion.div>
          ))}
        </div>
      </Panel>

      <Panel tag="1.2.7 • Skill Bars" title="Role Skill Profile Comparator" intro="Switch roles to watch core competency bars animate cleanly.">
        <BtnRow options={roles.map((r) => ({ v: r, label: r }))} value={role} onPick={setRole} accent={C.teal} />
        {skills[role].map(([label, pct, color]) => <Bar key={label} label={label} pct={pct} color={color} display={`${pct}%`} />)}
      </Panel>

      <Panel tag="1.2.8 • Tool Stack" title="Modern Data Stack by Layer" intro="Inspect the primary tools used at each stage of the lifecycle.">
        <BtnRow options={[{ v: 'ingest', label: 'Ingestion' }, { v: 'store', label: 'Storage' }, { v: 'eda', label: 'EDA' }, { v: 'model', label: 'Modeling' }]} value={layer} onPick={setLayer} accent={C.purple} />
        <Swap k={layer}><Note color={C.purple}>{tools}</Note></Swap>
      </Panel>

      <Panel tag="1.2.9 • Day-in-the-Life" title="Daily Focus Snapshot" intro="What each role typically spends the morning and afternoon doing.">
        <Note color={C.cyan}><strong>DE:</strong> Pipeline monitoring → schema fixes • <strong>DA:</strong> SQL cohorts → stakeholder deck • <strong>DS:</strong> Feature tests → CV metrics • <strong>MLE:</strong> Latency checks → Docker deploy.</Note>
      </Panel>

      <Panel tag="1.2.10 • Myth Buster" title="Role Myths vs. Industry Reality" intro="Flip through three common career misconceptions.">
        <BtnRow options={myths.map((_, i) => ({ v: i, label: `Myth ${i + 1}` }))} value={myth} onPick={setMyth} accent={C.amber} />
        <Swap k={myth}><Note color={C.emerald}><strong>{myths[myth].q}</strong><br />{myths[myth].a}</Note></Swap>
      </Panel>
    </>
  );
}

/* ==================== TOPIC 1.3 (+3 VISUAL BLOCKS -> 10) ==================== */
export function Topic13VisualSuite() {
  const [step, setStep] = useState(0);
  const [mutMode, setMutMode] = useState<'int' | 'list'>('list');
  const states = [
    { val: '42', type: 'int', bytes: 28, color: C.cyan },
    { val: '42.0', type: 'float', bytes: 24, color: C.teal },
    { val: '"42"', type: 'str', bytes: 51, color: C.purple },
    { val: 'True', type: 'bool', bytes: 28, color: C.emerald },
  ];
  const s = states[step];

  return (
    <>
      <Panel tag="1.3.8 • Dynamic Typing" title="Watch Variable x Morph Types at Runtime" intro="Python binds names to typed objects dynamically — step through reassignments.">
        <BtnRow options={states.map((st, i) => ({ v: i, label: `x = ${st.val}` }))} value={step} onPick={setStep} accent={s.color} />
        <Bar label={`type(x) = <class '${s.type}'>`} pct={(s.bytes / 60) * 100} color={s.color} display={`${s.bytes} bytes`} />
      </Panel>

      <Panel tag="1.3.9 • Memory Model" title="Immutable vs. Mutable Aliasing" intro="Toggle to see why b.append(4) surprises beginners on lists, while b = b + 1 is safe on ints.">
        <BtnRow options={[{ v: 'int', label: 'int (Immutable)' }, { v: 'list', label: 'list (Mutable!)' }]} value={mutMode} onPick={setMutMode} accent={mutMode === 'list' ? C.amber : C.emerald} />
        <Swap k={mutMode}>
          <Note color={mutMode === 'list' ? C.amber : C.emerald}>
            {mutMode === 'list'
              ? 'a = [1, 2]; b = a; b.append(3) → a is NOW [1, 2, 3]! Use b = a.copy() to detach.'
              : 'a = 10; b = a; b = b + 1 → a stays 10, b points to a new object 11.'}
          </Note>
        </Swap>
      </Panel>

      <Panel tag="1.3.10 • Float Reality" title="Why 0.1 + 0.2 !== 0.3 in IEEE-754 Floats" intro="Binary floating-point stores base-2 approximations, producing tiny rounding tails.">
        <Note color={C.amber}>
          <code>0.1 + 0.2 == 0.30000000000000004</code> (False for <code>== 0.3</code>). Fix: use <code>math.isclose(a, b)</code> or <code>round(x, 2)</code>.
        </Note>
      </Panel>
    </>
  );
}

/* ==================== TOPIC 1.4 (+1 VISUAL BLOCK -> 10) ==================== */
export function Topic14VisualSuite() {
  const marks = [78, 85, -1, 91, 32, 88];
  const [idx, setIdx] = useState(2);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setIdx((i) => (i + 1) % marks.length), 750);
    return () => clearInterval(id);
  }, [playing]);

  const cur = marks[idx];
  const action = cur < 0 ? 'continue (skip dirty -1!)' : cur >= 40 ? 'PASS → add to valid' : 'FAIL → flag mentor';

  return (
    <Panel tag="1.4.10 • Animated Loop" title="Live Loop Filter: Skip Dirty Sentinel Values" intro="Watch the loop pointer inspect each score and trigger continue on corrupted -1 entries.">
      <div style={{ display: 'flex', gap: 6, marginBottom: 10 }}>
        <BtnRow options={[{ v: playing ? 'stop' : 'play', label: playing ? 'Pause' : 'Play Loop' }]} value={playing ? 'stop' : 'play'} onPick={() => setPlaying((p) => !p)} accent={C.cyan} />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, minmax(0, 1fr))', gap: 6 }}>
        {marks.map((m, i) => (
          <motion.div key={i} onClick={() => setIdx(i)} animate={{ scale: i === idx ? 1.06 : 1, borderColor: i === idx ? (m < 0 ? C.amber : C.cyan) : C.border }} transition={spring}
            style={{ padding: '0.55rem', borderRadius: 6, background: C.layer, border: `2px solid ${i === idx ? C.cyan : C.border}`, textAlign: 'center', fontFamily: C.mono, cursor: 'pointer' }}>
            {m}
          </motion.div>
        ))}
      </div>
      <Note color={cur < 0 ? C.amber : cur >= 40 ? C.emerald : C.purple}><strong>i={idx} (mark={cur}):</strong> {action}</Note>
    </Panel>
  );
}

/* ==================== TOPIC 1.5 (+1 VISUAL BLOCK -> 10) ==================== */
export function Topic15VisualSuite() {
  const [stage, setStage] = useState(0);
  const frames = [
    'Caller: normalize([10, 20, 30]) pushed onto stack',
    'Local frame created: nums=[10,20,30], hi=30',
    'Computes scaled = [0.33, 0.67, 1.00]',
    'return pops local frame & hands list back to caller',
  ];
  return (
    <Panel tag="1.5.10 • Call Stack" title="Animated Function Call Stack & Return" intro="Step through how Python isolates local variables and pops them on return.">
      <BtnRow options={[0, 1, 2, 3].map((i) => ({ v: i, label: `Step ${i + 1}` }))} value={stage} onPick={setStage} accent={C.purple} />
      <Swap k={stage}><Note color={C.purple}><code>{frames[stage]}</code></Note></Swap>
    </Panel>
  );
}

/* ==================== TOPIC 1.6 (+3 VISUAL BLOCKS -> 10) ==================== */
export function Topic16VisualSuite() {
  const [order, setOrder] = useState<'clean' | 'stale'>('stale');
  const [checks, setChecks] = useState([true, true, false, false]);
  const labels = ['Restart & Run All passes', 'Fixed random seed set', 'requirements.txt pinned', 'Relative data paths used'];
  const score = Math.round((checks.filter(Boolean).length / 4) * 100);

  return (
    <>
      <Panel tag="1.6.8 • Kernel Bug" title="Hidden State Trap: Out-of-Order Execution" intro="Compare clean top-to-bottom execution with running cell 3 before re-running cell 2.">
        <BtnRow options={[{ v: 'clean', label: 'Order [1→2→3] ✓' }, { v: 'stale', label: 'Order [1→3→2] ⚠' }]} value={order} onPick={setOrder} accent={order === 'clean' ? C.emerald : C.amber} />
        <Swap k={order}>
          <Note color={order === 'clean' ? C.emerald : C.amber}>
            {order === 'clean' ? 'mean = 75.0 (matches fresh Restart & Run All!)' : 'mean = 62.0 (computed from STALE old list still living in RAM!)'}
          </Note>
        </Swap>
      </Panel>

      <Panel tag="1.6.9 • Reproducibility" title="Live Notebook Reproducibility Score" intro="Toggle habits to see your team-handoff readiness climb to 100%.">
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 10 }}>
          {labels.map((lb, i) => (
            <motion.button key={lb} whileTap={{ scale: 0.96 }} onClick={() => setChecks((c) => c.map((v, j) => (j === i ? !v : v)))}
              style={{ padding: '6px 10px', borderRadius: 6, cursor: 'pointer', fontSize: '0.76rem', border: `1px solid ${checks[i] ? C.emerald : C.border}`, background: checks[i] ? C.emerald : C.layer, color: checks[i] ? '#0b1220' : C.text, fontWeight: checks[i] ? 700 : 400 }}>
              {checks[i] ? '✓ ' : '○ '}{lb}
            </motion.button>
          ))}
        </div>
        <Bar label="Reproducibility Score" pct={score} color={score === 100 ? C.emerald : C.cyan} display={`${score}%`} />
      </Panel>

      <Panel tag="1.6.10 • Format Guide" title="Jupyter Notebook (.ipynb) vs. Python Script (.py)" intro="Rule of thumb for deciding when to migrate code out of notebooks.">
        <Note color={C.cyan}><strong>.ipynb:</strong> Exploration, charts, teaching narratives. <strong>.py:</strong> Reusable library code, tests, CI/CD, scheduled production jobs.</Note>
      </Panel>
    </>
  );
}

/* ==================== TOPIC 1.7 (+1 VISUAL BLOCK -> 10) ==================== */
export function Topic17VisualSuite() {
  const [mode, setMode] = useState<'row' | 'col'>('row');
  const base = [[10, 20, 30], [40, 50, 60], [70, 80, 90]];
  const vec = [1, 2, 3];
  const res = base.map((row, r) => row.map((v, c) => v + (mode === 'row' ? vec[c] : vec[r])));

  return (
    <Panel tag="1.7.10 • Broadcasting" title="Visual NumPy Broadcasting: (3,3) + (3,) vs (3,1)" intro="Toggle to watch the vector stretch across columns (row-wise) or down rows (column-wise).">
      <BtnRow options={[{ v: 'row', label: 'Add [1, 2, 3] → across cols' }, { v: 'col', label: 'Add [[1],[2],[3]] ↓ down rows' }]} value={mode} onPick={setMode} accent={mode === 'row' ? C.cyan : C.purple} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 6, fontFamily: C.mono, fontSize: '0.84rem' }}>
        {res.flat().map((v, i) => (
          <motion.div key={i} layout animate={{ backgroundColor: C.layer }} transition={spring}
            style={{ padding: '0.55rem', borderRadius: 5, textAlign: 'center', border: `1px solid ${mode === 'row' ? C.cyan : C.purple}`, color: C.text }}>
            {v}
          </motion.div>
        ))}
      </div>
    </Panel>
  );
}
