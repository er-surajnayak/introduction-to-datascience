'use client';

/**
 * Module 2 per-topic visual summaries (Topics 2.1–2.7).
 * Compact pipeline recap + key formula/number, rendered after the generic
 * <TopicSummary> in LessonLayout — same pattern as Module 3/5 summaries.
 * Theme colours come from carbon-theme.scss CSS variables.
 */
import React from 'react';
import { motion } from 'framer-motion';
import { Tag } from '@carbon/react';

const C = {
  cyan: 'var(--ds-cyan)',
  teal: 'var(--ds-teal)',
  emerald: 'var(--ds-emerald)',
  amber: 'var(--ds-amber)',
  text: 'var(--ds-text-primary)',
  sub: 'var(--ds-text-secondary)',
  muted: 'var(--ds-text-muted)',
  border: 'var(--ds-border-subtle)',
  layer: 'var(--ds-bg-core)',
  surface: 'var(--ds-bg-surface)',
  mono: 'var(--ds-font-mono)',
};

interface SummarySpec {
  tag: string;
  title: string;
  steps: string[];
  formula: string;
  takeaway: string;
}

function SummaryShell({ tag, title, steps, formula, takeaway }: SummarySpec) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.35 }}
      className="ds-glass-panel"
      style={{
        background: C.surface,
        border: `1px solid ${C.border}`,
        borderRadius: 10,
        padding: '1.25rem',
        marginBottom: '1.5rem',
        color: C.text,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6, flexWrap: 'wrap' }}>
        <Tag type="cyan" size="sm">{tag}</Tag>
        <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 700 }}>{title}</h3>
      </div>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'stretch',
          gap: 8,
          margin: '0.75rem 0',
        }}
      >
        {steps.map((step, i) => (
          <React.Fragment key={step}>
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.3, delay: i * 0.08 }}
              style={{
                flex: '1 1 110px',
                border: `1px solid ${i === steps.length - 1 ? C.emerald : C.border}`,
                background: C.layer,
                borderRadius: 10,
                padding: '0.6rem 0.7rem',
              }}
            >
              <div style={{ fontFamily: C.mono, fontSize: '0.7rem', color: C.cyan, marginBottom: 2 }}>
                {String(i + 1).padStart(2, '0')}
              </div>
              <div style={{ fontSize: '0.82rem', fontWeight: 600, lineHeight: 1.35 }}>{step}</div>
            </motion.div>
            {i < steps.length - 1 && (
              <span aria-hidden style={{ alignSelf: 'center', color: C.muted, fontWeight: 700 }}>→</span>
            )}
          </React.Fragment>
        ))}
      </div>
      <div
        style={{
          fontFamily: C.mono,
          fontSize: '0.82rem',
          color: C.teal,
          border: `1px solid ${C.border}`,
          background: C.layer,
          borderRadius: 8,
          padding: '0.55rem 0.8rem',
          marginBottom: 8,
          overflowX: 'auto',
          whiteSpace: 'nowrap',
        }}
      >
        {formula}
      </div>
      <p style={{ margin: 0, fontSize: '0.85rem', color: C.sub, lineHeight: 1.55 }}>{takeaway}</p>
    </motion.section>
  );
}

export function Topic21Summary() {
  return (
    <SummaryShell
      tag="2.1 · Summary"
      title="APIs & Data Streams: The Request–Response Pipeline"
      steps={['Question', 'GET endpoint + params', 'Check status (200?)', 'JSON payload', '.json() → row dicts', 'DataFrame']}
      formula="URL = base + endpoint + ?key=value   ·   401 auth · 404 missing · 429 back off · 500 server"
      takeaway="API first, scraping last. Keys live in environment variables, never in code; streams need a sliding window, batch needs a schedule."
    />
  );
}

export function Topic22Summary() {
  return (
    <SummaryShell
      tag="2.2 · Summary"
      title="Web Scraping & Parsing: HTML In, Table Out"
      steps={['URL', 'Polite GET (delay, User-Agent)', 'Raw HTML', 'DOM + CSS selectors', 'Text / attributes', 'DataFrame']}
      formula="records = |find_all(selector)|   ·   find() = first match, find_all() = every match"
      takeaway="Check robots.txt and Terms of Service before scraping. Empty HTML shell? It is a JavaScript app — find its underlying API instead."
    />
  );
}

export function Topic23Summary() {
  return (
    <SummaryShell
      tag="2.3 · Summary"
      title="Data Types & Sources: Meaning Before Maths"
      steps={['Source', 'Real-world meaning', 'Data Science type', 'Data dictionary', 'Quality checks', 'Cleaning']}
      formula="discrete = counted (ℤ) · continuous = measured (ℝ) · ordinal = ranked, gaps undefined"
      takeaway="Storage type is not analytical type: an integer ID is a label, not a measurement — never average an ID or PIN code."
    />
  );
}

export function Topic24Summary() {
  return (
    <SummaryShell
      tag="2.4 · Summary"
      title="Missing Data: Diagnose the Mechanism, Then Fill"
      steps={['Detect (isna)', 'Measure % missing', 'MCAR / MAR / MNAR?', 'Drop · impute · indicator', 'Validate bounds & rows']}
      formula="missing % = df.isna().mean() × 100   ·   mean = symmetric, median = skewed, mode = categorical"
      takeaway="Missing never means zero. Mean-filling shrinks variance, and imputed values are estimates — validate nulls, bounds and row count after."
    />
  );
}

export function Topic25Summary() {
  return (
    <SummaryShell
      tag="2.5 · Summary"
      title="Outliers: Flag, Investigate, Then Treat"
      steps={['Plot first', 'Five-number summary', 'IQR / z-score flags', 'Error or signal?', 'Keep · correct · remove · cap · transform', 'Validate']}
      formula="IQR = Q3 − Q1   ·   fences = Q1 − 1.5·IQR , Q3 + 1.5·IQR   ·   z = (x − μ)/σ"
      takeaway="A fence flags a potential outlier, never proves an error. Z-scores suffer masking; median and IQR stay robust."
    />
  );
}

export function Topic26Summary() {
  return (
    <SummaryShell
      tag="2.6 · Summary"
      title="Formatting & Normalization: One Token per Concept"
      steps={['Inspect uniques & dtypes', 'Define canonical standard', 'Strip · map · coerce', 'Parse dates explicitly', 'Normalize to [0, 1]', 'Validate']}
      formula="x′ = (x − xmin) / (xmax − xmin) ∈ [0, 1]   ·   errors='coerce' turns junk into visible NaN"
      takeaway="Symbols belong in display, not storage; “00123” stays text; and 01/02/2026 needs a locale decision before parsing."
    />
  );
}

export function Topic27Summary() {
  return (
    <SummaryShell
      tag="2.7 · Summary"
      title="NumPy & Pandas: From Clean Grid to Insight"
      steps={['Inspect (shape, dtypes)', 'Filter (masks, loc/iloc)', 'Engineer columns', 'Groupby split-apply-combine', 'Merge / concat', 'Insight']}
      formula="axis=0 → per column · axis=1 → per row   ·   np.std ddof=0 (8.66) vs Pandas ddof=1"
      takeaway="NumPy vectorizes the maths, Pandas labels the table. Merge joins on keys; concat only stacks — know which one you need."
    />
  );
}
