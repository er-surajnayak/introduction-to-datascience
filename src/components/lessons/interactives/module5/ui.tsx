'use client';

/**
 * Shared framer-motion UI primitives & OLS/Ridge math helpers for Module 5 (Topics 5.4–5.6).
 * Uses only theme CSS variables defined in carbon-theme.scss for crisp dark & light contrast.
 */
import React from 'react';
import { Tag } from '@carbon/react';
import { AnimatePresence, motion } from 'framer-motion';

export const C = {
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

export const spring = { type: 'spring' as const, stiffness: 170, damping: 24 };

export function Panel({
  tag,
  tagType = 'cyan',
  title,
  intro,
  badge,
  children,
}: {
  tag: string;
  tagType?: 'cyan' | 'teal' | 'purple' | 'blue' | 'green' | 'cool-gray' | 'warm-gray';
  title: string;
  intro: string;
  badge?: string;
  children: React.ReactNode;
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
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
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 8,
          marginBottom: 6,
        }}
      >
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
          <Tag type={tagType} size="sm">
            {tag}
          </Tag>
          <span style={{ fontWeight: 600, fontSize: '0.95rem', color: C.text }}>{title}</span>
        </div>
        {badge && (
          <span style={{ fontSize: '0.72rem', fontFamily: C.mono, color: C.muted }}>{badge}</span>
        )}
      </div>
      <p style={{ color: C.sub, fontSize: '0.86rem', lineHeight: 1.5, margin: '0 0 0.9rem' }}>
        {intro}
      </p>
      {children}
    </motion.section>
  );
}

export function BtnRow<T extends string | number>({
  options,
  value,
  onPick,
  accent = C.cyan,
}: {
  options: Array<{ v: T; label: string }>;
  value: T;
  onPick: (v: T) => void;
  accent?: string;
}) {
  return (
    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: '0.85rem' }}>
      {options.map((o) => {
        const active = value === o.v;
        return (
          <motion.button
            key={String(o.v)}
            whileTap={{ scale: 0.96 }}
            onClick={() => onPick(o.v)}
            style={{
              padding: '6px 12px',
              borderRadius: 999,
              cursor: 'pointer',
              fontSize: '0.78rem',
              border: `1px solid ${active ? accent : C.border}`,
              background: active ? accent : C.layer,
              color: active ? '#0b1220' : C.text,
              fontWeight: active ? 700 : 400,
              transition: 'background 0.2s, color 0.2s, border-color 0.2s',
            }}
          >
            {o.label}
          </motion.button>
        );
      })}
    </div>
  );
}

export function ActionBtn({
  label,
  onClick,
  active,
  accent = C.cyan,
  disabled = false,
}: {
  label: string;
  onClick: () => void;
  active?: boolean;
  accent?: string;
  disabled?: boolean;
}) {
  return (
    <motion.button
      whileTap={disabled ? undefined : { scale: 0.96 }}
      onClick={onClick}
      disabled={disabled}
      style={{
        padding: '6px 13px',
        borderRadius: 6,
        cursor: disabled ? 'not-allowed' : 'pointer',
        fontSize: '0.78rem',
        fontWeight: 600,
        opacity: disabled ? 0.45 : 1,
        border: `1px solid ${active ? accent : C.border}`,
        background: active ? accent : C.layer,
        color: active ? '#0b1220' : C.text,
        transition: 'background 0.2s, color 0.2s, border-color 0.2s',
      }}
    >
      {label}
    </motion.button>
  );
}

export function SliderRow({
  label,
  value,
  min,
  max,
  step,
  onChange,
  fmt,
  accent = C.cyan,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  fmt?: (v: number) => string;
  accent?: string;
}) {
  return (
    <label style={{ display: 'block', marginBottom: '0.75rem' }}>
      <span style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', marginBottom: 4 }}>
        <span style={{ color: C.sub }}>{label}</span>
        <strong style={{ fontFamily: C.mono, color: accent }}>{fmt ? fmt(value) : value}</strong>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-label={label}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ width: '100%', accentColor: accent }}
      />
    </label>
  );
}

export function Bar({
  label,
  pct,
  color,
  display,
}: {
  label: string;
  pct: number;
  color: string;
  display: string;
}) {
  return (
    <div style={{ marginBottom: 8 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: C.sub, marginBottom: 3 }}>
        <span>{label}</span>
        <span style={{ fontFamily: C.mono, color: C.text }}>{display}</span>
      </div>
      <div style={{ height: 12, background: C.layer, border: `1px solid ${C.border}`, borderRadius: 4, overflow: 'hidden' }}>
        <motion.div
          animate={{ width: `${Math.max(0, Math.min(100, pct))}%` }}
          transition={spring}
          style={{ height: '100%', background: color, borderRadius: 4 }}
        />
      </div>
    </div>
  );
}

export function StatCard({
  label,
  value,
  sub,
  color = C.cyan,
}: {
  label: string;
  value: string;
  sub?: string;
  color?: string;
}) {
  return (
    <div
      style={{
        background: C.layer,
        border: `1px solid ${C.border}`,
        borderRadius: 6,
        padding: '0.65rem 0.85rem',
      }}
    >
      <div style={{ fontSize: '0.68rem', color: C.muted, textTransform: 'uppercase', letterSpacing: '0.03em' }}>
        {label}
      </div>
      <div style={{ fontSize: '1.15rem', fontWeight: 700, fontFamily: C.mono, color, marginTop: 2 }}>
        {value}
      </div>
      {sub && <div style={{ fontSize: '0.7rem', color: C.muted, marginTop: 2 }}>{sub}</div>}
    </div>
  );
}

export function Swap({ k, children }: { k: string | number; children: React.ReactNode }) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={k}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.2 }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

export function Note({ children, color = C.cyan }: { children: React.ReactNode; color?: string }) {
  return (
    <div
      style={{
        background: C.layer,
        borderLeft: `3px solid ${color}`,
        borderRadius: 4,
        padding: '0.65rem 0.85rem',
        fontSize: '0.82rem',
        color: C.sub,
        lineHeight: 1.5,
        marginTop: '0.75rem',
      }}
    >
      {children}
    </div>
  );
}

/* ---------- math helpers ---------- */

export function mean(a: number[]): number {
  return a.length ? a.reduce((s, v) => s + v, 0) / a.length : 0;
}

export function scaleLin(v: number, d0: number, d1: number, r0: number, r1: number): number {
  if (Math.abs(d1 - d0) < 1e-9) return (r0 + r1) / 2;
  return r0 + ((v - d0) / (d1 - d0)) * (r1 - r0);
}

export function fitSimpleOLS(xs: number[], ys: number[]): { intercept: number; slope: number } {
  const mx = mean(xs);
  const my = mean(ys);
  let num = 0;
  let den = 0;
  for (let i = 0; i < xs.length; i++) {
    num += (xs[i] - mx) * (ys[i] - my);
    den += (xs[i] - mx) ** 2;
  }
  const slope = den > 1e-9 ? num / den : 0;
  return { intercept: my - slope * mx, slope };
}

export function rmse(actual: number[], pred: number[]): number {
  if (!actual.length) return 0;
  const mse = actual.reduce((s, y, i) => s + (y - pred[i]) ** 2, 0) / actual.length;
  return Math.sqrt(mse);
}

export function mae(actual: number[], pred: number[]): number {
  if (!actual.length) return 0;
  return actual.reduce((s, y, i) => s + Math.abs(y - pred[i]), 0) / actual.length;
}

export function r2Score(actual: number[], pred: number[]): number {
  const my = mean(actual);
  const tss = actual.reduce((s, y) => s + (y - my) ** 2, 0);
  const rss = actual.reduce((s, y, i) => s + (y - pred[i]) ** 2, 0);
  return tss > 1e-9 ? 1 - rss / tss : 0;
}

// Gaussian elimination solver for small linear systems (Ax = b)
function solveLinear(A: number[][], b: number[]): number[] {
  const n = b.length;
  const M = A.map((row, i) => [...row, b[i]]);
  for (let i = 0; i < n; i++) {
    let pivot = i;
    for (let r = i + 1; r < n; r++) {
      if (Math.abs(M[r][i]) > Math.abs(M[pivot][i])) pivot = r;
    }
    [M[i], M[pivot]] = [M[pivot], M[i]];
    const diag = Math.abs(M[i][i]) < 1e-10 ? 1e-10 : M[i][i];
    for (let c = i; c <= n; c++) M[i][c] /= diag;
    for (let r = 0; r < n; r++) {
      if (r === i) continue;
      const factor = M[r][i];
      for (let c = i; c <= n; c++) M[r][c] -= factor * M[i][c];
    }
  }
  return M.map((row) => row[n]);
}

// Fit polynomial ridge regression on x scaled to [-1, 1] for rock-solid conditioning
export function fitPolyRidge(
  xs: number[],
  ys: number[],
  degree: number,
  lambda = 1e-6,
  xMin?: number,
  xMax?: number
): { coefs: number[]; predict: (x: number) => number } {
  const lo = xMin ?? Math.min(...xs);
  const hi = xMax ?? Math.max(...xs);
  const norm = (x: number) => (hi === lo ? 0 : ((x - lo) / (hi - lo)) * 2 - 1);
  const p = degree + 1;

  const XtX = Array.from({ length: p }, () => new Array(p).fill(0));
  const Xty = new Array(p).fill(0);

  for (let i = 0; i < xs.length; i++) {
    const z = norm(xs[i]);
    const row = Array.from({ length: p }, (_, d) => z ** d);
    for (let r = 0; r < p; r++) {
      Xty[r] += row[r] * ys[i];
      for (let c = 0; c < p; c++) {
        XtX[r][c] += row[r] * row[c];
      }
    }
  }
  // Do not penalize intercept (r = 0)
  for (let r = 1; r < p; r++) {
    XtX[r][r] += lambda;
  }
  const coefs = solveLinear(XtX, Xty);
  return {
    coefs,
    predict: (x: number) => {
      const z = norm(x);
      return coefs.reduce((sum, w, d) => sum + w * z ** d, 0);
    },
  };
}

export function polyPath(fn: (x: number) => number, x0: number, x1: number, steps: number, mapX: (x: number) => number, mapY: (y: number) => number): string {
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const x = x0 + (i / steps) * (x1 - x0);
    const y = Math.max(-50, Math.min(80, fn(x)));
    pts.push(`${i === 0 ? 'M' : 'L'} ${mapX(x).toFixed(1)} ${mapY(y).toFixed(1)}`);
  }
  return pts.join(' ');
}
