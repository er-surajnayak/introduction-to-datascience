'use client';

import React, { useState } from 'react';
import { Tag } from '@carbon/react';

/**
 * FeatureAnalysisLab (Topic 3.6)
 * Three linked explorations:
 *  1. Feature-type x target-type matrix -> recommended plot + statistic.
 *  2. Preset feature audit cards with computed verdicts (constant,
 *     identifier, missingness, redundancy via VIF).
 *  3. A leakage toggle showing how a copied-target feature produces a
 *     suspiciously perfect score that must be rejected.
 */

type VarType = 'numeric' | 'categorical';

const MATRIX: Record<string, { plot: string; statistic: string; example: string; caution: string }> = {
  'numeric-numeric': {
    plot: 'Scatter plot',
    statistic: 'Pearson / Spearman correlation',
    example: 'study_hours vs. marks: r = 0.997 in the lesson dataset — check the scatter for curvature and outliers before trusting it.',
    caution: 'Correlation only sees linear (Pearson) or monotonic (Spearman) association; a U-shape can hide at r ≈ 0.',
  },
  'categorical-numeric': {
    plot: 'Box plot / violin plot per category',
    statistic: 'Group means + counts, ANOVA F (preview)',
    example: 'city vs. marks: Delhi mean 84.0 (n = 2), Mumbai 64.7 (n = 3), Pune 62.4 (n = 5); ANOVA F = 1.744, p = 0.243.',
    caution: 'Tiny groups give fragile means. Always print the count beside every group mean.',
  },
  'numeric-categorical': {
    plot: 'Box / violin plot of the feature, split by target class',
    statistic: 'Class-wise means and medians; separation between distributions',
    example: 'attendance_pct split by pass/fail: if the two boxes barely overlap, attendance separates the classes well.',
    caution: 'Overlapping distributions can still help a multivariate model; weak univariate separation is not an automatic drop.',
  },
  'categorical-categorical': {
    plot: 'Stacked bar chart of row percentages',
    statistic: 'Contingency table + chi-square',
    example: 'hostel vs. pass [[30, 10], [10, 30]]: expected counts are 20 per cell under independence, chi-square = 20.0, dof = 1.',
    caution: 'Chi-square needs adequate expected counts (roughly 5+ per cell); merge rare categories when cells are tiny.',
  },
};

interface PresetFeature {
  name: string;
  type: string;
  cardinality: number;
  rows: number;
  missingPct: number;
  strength: number; // |association with target|, 0..1, for the bar
  strengthLabel: string;
  verdict: string;
  verdictTag: 'green' | 'red' | 'warm-gray' | 'purple';
}

const PRESETS: PresetFeature[] = [
  {
    name: 'study_hours',
    type: 'numeric',
    cardinality: 7,
    rows: 10,
    missingPct: 0,
    strength: 0.997,
    strengthLabel: '|r| with marks = 0.997',
    verdict: 'Keep, but note redundancy: VIF = 191.86 against attendance + screen_time, so do not interpret its linear coefficient alone.',
    verdictTag: 'green',
  },
  {
    name: 'city',
    type: 'categorical',
    cardinality: 3,
    rows: 10,
    missingPct: 0,
    strength: 0.35,
    strengthLabel: 'group-mean spread is modest; ANOVA p = 0.243',
    verdict: 'Keep as categorical (one-hot). Delhi mean rests on n = 2, so treat the gap as fragile, not a finding.',
    verdictTag: 'warm-gray',
  },
  {
    name: 'country',
    type: 'categorical (constant)',
    cardinality: 1,
    rows: 10,
    missingPct: 0,
    strength: 0,
    strengthLabel: 'variance = 0; cannot separate outcomes',
    verdict: 'Drop. Cardinality 1 and zero variance: every student has the same value, so it carries no information.',
    verdictTag: 'red',
  },
  {
    name: 'student_id',
    type: 'identifier',
    cardinality: 10,
    rows: 10,
    missingPct: 0,
    strength: 0.1,
    strengthLabel: 'unique ratio = 1.00; memorisation risk',
    verdict: 'Drop from features (keep as a join key). Near-unique IDs let a model memorise rows instead of learning patterns.',
    verdictTag: 'red',
  },
  {
    name: 'scholarship_amt',
    type: 'numeric, partly missing',
    cardinality: 4,
    rows: 10,
    missingPct: 20,
    strength: 0.892,
    strengthLabel: '|r| with marks = 0.892 where present',
    verdict: 'Investigate missingness first: 20% missing may mean "never applied", which is signal. Test an is_missing indicator before imputing.',
    verdictTag: 'purple',
  },
];

function Bar({ label, value, display, color }: { label: string; value: number; display: string; color: string }) {
  const pct = Math.max(0, Math.min(100, value * 100));
  return (
    <div style={{ marginBottom: '0.65rem' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: '0.8rem',
          color: 'var(--ds-text-secondary)',
          marginBottom: '0.25rem',
        }}
      >
        <span>{label}</span>
        <strong style={{ color: 'var(--ds-text-primary)', fontFamily: 'var(--ds-font-mono)' }}>{display}</strong>
      </div>
      <div
        style={{
          height: '10px',
          borderRadius: '999px',
          background: 'var(--ds-bg-core)',
          border: '1px solid var(--ds-border-subtle)',
          overflow: 'hidden',
        }}
      >
        <div style={{ width: `${pct}%`, height: '100%', background: color, borderRadius: '999px', transition: 'width 0.35s ease' }} />
      </div>
    </div>
  );
}

export function FeatureAnalysisLab() {
  const [featureType, setFeatureType] = useState<VarType>('categorical');
  const [targetType, setTargetType] = useState<VarType>('numeric');
  const [selected, setSelected] = useState<PresetFeature>(PRESETS[0]);
  const [leakageOn, setLeakageOn] = useState(false);
  const [r2Others, setR2Others] = useState(0.9);

  const cell = MATRIX[`${featureType}-${targetType}`];
  const vif = 1 / (1 - r2Others);
  const uniqueRatio = selected.cardinality / selected.rows;

  const selectStyle: React.CSSProperties = {
    background: 'var(--ds-bg-core)',
    color: 'var(--ds-text-primary)',
    border: '1px solid var(--ds-border-strong)',
    borderRadius: '6px',
    padding: '0.45rem 0.6rem',
    fontSize: '0.9rem',
  };

  return (
    <section
      className="ds-glass-panel"
      style={{
        background: 'var(--ds-bg-surface)',
        border: '1px solid var(--ds-border-subtle)',
        borderRadius: '12px',
        padding: '1.5rem',
        color: 'var(--ds-text-primary)',
      }}
    >
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center', marginBottom: '0.75rem' }}>
        <h3 style={{ margin: 0, fontSize: '1.15rem' }}>Feature Analysis Lab</h3>
        <Tag type="cyan">Topic 3.6</Tag>
        <Tag type="purple">Univariate → Bivariate → Multivariate</Tag>
      </div>

      {/* 1. Type matrix */}
      <h4 style={{ margin: '0.5rem 0' }}>1. Pick the types, get the right tool</h4>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginBottom: '0.85rem' }}>
        <label style={{ fontSize: '0.9rem', color: 'var(--ds-text-secondary)' }}>
          Feature type{' '}
          <select
            value={featureType}
            onChange={(e) => setFeatureType(e.target.value as VarType)}
            style={selectStyle}
            aria-label="Feature type"
          >
            <option value="numeric">numeric</option>
            <option value="categorical">categorical</option>
          </select>
        </label>
        <label style={{ fontSize: '0.9rem', color: 'var(--ds-text-secondary)' }}>
          Target type{' '}
          <select
            value={targetType}
            onChange={(e) => setTargetType(e.target.value as VarType)}
            style={selectStyle}
            aria-label="Target type"
          >
            <option value="numeric">numeric</option>
            <option value="categorical">categorical</option>
          </select>
        </label>
      </div>
      <div
        style={{
          border: '1px solid var(--ds-border-subtle)',
          borderRadius: '10px',
          padding: '1rem',
          background: 'var(--ds-bg-core)',
          marginBottom: '1.5rem',
        }}
      >
        <p style={{ margin: '0 0 0.4rem' }}>
          <strong>Plot:</strong> {cell.plot} &nbsp;·&nbsp; <strong>Statistic:</strong> {cell.statistic}
        </p>
        <p style={{ margin: '0 0 0.4rem', color: 'var(--ds-text-secondary)', lineHeight: 1.55 }}>{cell.example}</p>
        <p style={{ margin: 0, color: 'var(--ds-magenta)', lineHeight: 1.55, fontSize: '0.9rem' }}>
          Watch out: {cell.caution}
        </p>
      </div>

      {/* 2. Preset feature audit */}
      <h4 style={{ margin: '0.5rem 0' }}>2. Audit a preset feature</h4>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.85rem' }}>
        {PRESETS.map((f) => (
          <button
            key={f.name}
            type="button"
            onClick={() => setSelected(f)}
            aria-pressed={selected.name === f.name}
            style={{
              background: selected.name === f.name ? 'var(--ds-cyan)' : 'var(--ds-bg-core)',
              color: selected.name === f.name ? 'var(--ds-bg-core)' : 'var(--ds-text-primary)',
              border: '1px solid var(--ds-border-strong)',
              borderRadius: '999px',
              padding: '0.4rem 0.85rem',
              fontFamily: 'var(--ds-font-mono)',
              fontSize: '0.85rem',
              cursor: 'pointer',
            }}
          >
            {f.name}
          </button>
        ))}
      </div>
      <div
        style={{
          border: '1px solid var(--ds-border-subtle)',
          borderRadius: '10px',
          padding: '1rem',
          background: 'var(--ds-bg-core)',
          marginBottom: '1.5rem',
        }}
      >
        <p style={{ marginTop: 0 }}>
          <strong style={{ fontFamily: 'var(--ds-font-mono)' }}>{selected.name}</strong>{' '}
          <span style={{ color: 'var(--ds-text-muted)' }}>({selected.type})</span>{' '}
          <Tag type={selected.verdictTag}>{selected.verdictTag === 'red' ? 'drop' : selected.verdictTag === 'green' ? 'keep' : 'investigate'}</Tag>
        </p>
        <Bar label="Association strength with target" value={selected.strength} display={selected.strengthLabel} color="var(--ds-cyan)" />
        <Bar
          label="Unique ratio (cardinality / rows)"
          value={uniqueRatio}
          display={`${selected.cardinality}/${selected.rows} = ${uniqueRatio.toFixed(2)}`}
          color="var(--ds-purple)"
        />
        <Bar label="Missing share" value={selected.missingPct / 100} display={`${selected.missingPct}%`} color="var(--ds-magenta)" />
        <p style={{ marginBottom: 0, color: 'var(--ds-text-secondary)', lineHeight: 1.55 }}>{selected.verdict}</p>
      </div>

      {/* 3. VIF + leakage */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '1.25rem',
          alignItems: 'start',
        }}
      >
        <div>
          <h4 style={{ margin: '0.5rem 0' }}>3. Redundancy: feel the VIF</h4>
          <label style={{ display: 'block', fontSize: '0.9rem', color: 'var(--ds-text-secondary)' }}>
            R² when regressing this feature on the others:{' '}
            <strong style={{ color: 'var(--ds-text-primary)', fontFamily: 'var(--ds-font-mono)' }}>
              {r2Others.toFixed(2)}
            </strong>
            <input
              type="range"
              min={0}
              max={0.99}
              step={0.01}
              value={r2Others}
              onChange={(e) => setR2Others(Number(e.target.value))}
              style={{ width: '100%', accentColor: 'var(--ds-purple)', marginTop: '0.4rem' }}
              aria-label="R squared of feature on other features"
            />
          </label>
          <p style={{ lineHeight: 1.55, color: 'var(--ds-text-secondary)' }}>
            VIF = 1 / (1 − {r2Others.toFixed(2)}) ={' '}
            <strong
              style={{
                fontFamily: 'var(--ds-font-mono)',
                fontSize: '1.15rem',
                color: vif > 10 ? 'var(--ds-red)' : vif > 5 ? 'var(--ds-magenta)' : 'var(--ds-teal)',
              }}
            >
              {vif.toFixed(2)}
            </strong>{' '}
            {vif > 10
              ? '— severe multicollinearity: drop, combine, or regularise before interpreting coefficients.'
              : vif > 5
                ? '— warning zone: the other features already explain most of this one.'
                : '— acceptable: this feature brings mostly its own information.'}
          </p>
        </div>

        <div>
          <h4 style={{ margin: '0.5rem 0' }}>4. The leakage toggle</h4>
          <label
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.6rem',
              fontSize: '0.92rem',
              color: 'var(--ds-text-secondary)',
              cursor: 'pointer',
            }}
          >
            <input
              type="checkbox"
              checked={leakageOn}
              onChange={(e) => setLeakageOn(e.target.checked)}
              style={{ accentColor: 'var(--ds-red)', width: '1.05rem', height: '1.05rem' }}
            />
            Add <span style={{ fontFamily: 'var(--ds-font-mono)' }}>total_marks</span> (copied from the result sheet)
            as a feature
          </label>
          <div
            style={{
              marginTop: '0.8rem',
              border: `1px solid ${leakageOn ? 'var(--ds-red)' : 'var(--ds-border-subtle)'}`,
              borderRadius: '10px',
              padding: '0.9rem 1rem',
              background: 'var(--ds-bg-core)',
            }}
          >
            {leakageOn ? (
              <>
                <p style={{ margin: '0 0 0.4rem' }}>
                  Validation R² jumps to{' '}
                  <strong style={{ fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-red)' }}>1.000</strong> and{' '}
                  <span style={{ fontFamily: 'var(--ds-font-mono)' }}>total_marks</span> takes ~100% importance
                  (r with marks = 1.000).
                </p>
                <p style={{ margin: 0, color: 'var(--ds-text-secondary)', lineHeight: 1.55 }}>
                  Suspiciously perfect means leaked, not brilliant: total_marks is the target itself, known only after
                  the exam. At prediction time this column will not exist and the model collapses. Remove it, however
                  predictive it looks.
                </p>
              </>
            ) : (
              <p style={{ margin: 0, color: 'var(--ds-text-secondary)', lineHeight: 1.55 }}>
                Honest features only (study_hours, attendance, screen_time): strong but imperfect association, and
                every value is known before the exam. Toggle the leaked column on and watch the score become
                perfect — and worthless.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
