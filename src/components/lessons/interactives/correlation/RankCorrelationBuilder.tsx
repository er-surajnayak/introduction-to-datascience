'use client';

import React, { useState } from 'react';
import { Button, Tag, InlineNotification } from '@carbon/react';
import { ChevronUp, ChevronDown, Reset } from '@carbon/icons-react';
import { spearmanNoTiesFormula, spearmanCorrelation } from '@/lib/correlationStats';

interface StudentRank {
  id: string;
  name: string;
  mathsRank: number;
  pythonRank: number;
}

const INITIAL_STUDENTS: StudentRank[] = [
  { id: 'A', name: 'Student A', mathsRank: 1, pythonRank: 2 },
  { id: 'B', name: 'Student B', mathsRank: 2, pythonRank: 1 },
  { id: 'C', name: 'Student C', mathsRank: 3, pythonRank: 3 },
  { id: 'D', name: 'Student D', mathsRank: 4, pythonRank: 5 },
  { id: 'E', name: 'Student E', mathsRank: 5, pythonRank: 4 },
];

export function RankCorrelationBuilder() {
  const [students, setStudents] = useState<StudentRank[]>(INITIAL_STUDENTS);

  // Swap python rank of adjacent students
  const handleMovePythonRank = (index: number, direction: 'up' | 'down') => {
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= students.length) return;

    setStudents((prev) => {
      const next = [...prev];
      const tempRank = next[index].pythonRank;
      next[index].pythonRank = next[targetIndex].pythonRank;
      next[targetIndex].pythonRank = tempRank;
      return next;
    });
  };

  const ranksX = students.map((s) => s.mathsRank);
  const ranksY = students.map((s) => s.pythonRank);

  const calc = spearmanNoTiesFormula(ranksX, ranksY);
  const rSpearman = spearmanCorrelation(ranksX, ranksY);

  return (
    <div
      className="ds-glass-panel"
      style={{
        padding: '2rem',
        borderRadius: '4px',
        border: '1px solid var(--ds-border-subtle)',
        marginBottom: '2rem',
        background: 'var(--ds-bg-surface)',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Tag type="blue" size="md">Section 3.4.12</Tag>
          <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--ds-text-primary)' }}>
            Rank Correlation Builder: Calculating Spearman rs from Differences
          </span>
        </div>
        <Button
          size="sm"
          kind="ghost"
          renderIcon={Reset}
          onClick={() => setStudents(INITIAL_STUDENTS)}
        >
          Reset Ranks
        </Button>
      </div>

      <p style={{ fontSize: '0.9375rem', color: 'var(--ds-text-secondary)', lineHeight: 1.5, marginBottom: '1.25rem' }}>
        Use the up and down arrow buttons to reorder the Python course ranks. Watch how difference d and squared difference d&sup2; change, and see Spearman&apos;s rs recalculate dynamically.
      </p>

      {/* Interactive Table */}
      <div style={{ overflowX: 'auto', marginBottom: '1.5rem' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8125rem', textAlign: 'center' }}>
          <thead>
            <tr style={{ background: 'var(--ds-bg-core)', borderBottom: '2px solid var(--ds-border-strong)' }}>
              <th style={{ padding: '8px' }}>Student</th>
              <th style={{ padding: '8px' }}>Maths Rank (X)</th>
              <th style={{ padding: '8px' }}>Python Rank (Y)</th>
              <th style={{ padding: '8px' }}>Adjust Y Rank</th>
              <th style={{ padding: '8px' }}>d = X - Y</th>
              <th style={{ padding: '8px' }}>d&sup2;</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s, idx) => {
              const diff = calc.d[idx];
              const diffSq = calc.dSquared[idx];
              return (
                <tr key={s.id} style={{ borderBottom: '1px solid var(--ds-border-subtle)' }}>
                  <td style={{ padding: '8px', fontWeight: 600 }}>{s.name}</td>
                  <td style={{ padding: '8px', fontFamily: 'var(--ds-font-mono)' }}>{s.mathsRank}</td>
                  <td style={{ padding: '8px', fontFamily: 'var(--ds-font-mono)', fontWeight: 600, color: 'var(--ds-blue)' }}>
                    {s.pythonRank}
                  </td>
                  <td style={{ padding: '6px' }}>
                    <div style={{ display: 'inline-flex', gap: '4px' }}>
                      <Button
                        size="sm"
                        kind="ghost"
                        hasIconOnly
                        renderIcon={ChevronUp}
                        iconDescription="Move rank up"
                        disabled={idx === 0}
                        onClick={() => handleMovePythonRank(idx, 'up')}
                      />
                      <Button
                        size="sm"
                        kind="ghost"
                        hasIconOnly
                        renderIcon={ChevronDown}
                        iconDescription="Move rank down"
                        disabled={idx === students.length - 1}
                        onClick={() => handleMovePythonRank(idx, 'down')}
                      />
                    </div>
                  </td>
                  <td style={{ padding: '8px', fontFamily: 'var(--ds-font-mono)', color: diff === 0 ? 'var(--ds-teal)' : 'var(--ds-text-primary)' }}>
                    {diff > 0 ? `+${diff}` : diff}
                  </td>
                  <td style={{ padding: '8px', fontFamily: 'var(--ds-font-mono)', fontWeight: 600, color: 'var(--ds-magenta)' }}>
                    {diffSq}
                  </td>
                </tr>
              );
            })}
            <tr style={{ background: 'var(--ds-bg-core)', fontWeight: 700, borderTop: '2px solid var(--ds-border-strong)' }}>
              <td style={{ padding: '10px' }} colSpan={4}>Summation Total (&Sigma;)</td>
              <td style={{ padding: '10px', fontFamily: 'var(--ds-font-mono)' }}>0</td>
              <td style={{ padding: '10px', fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-magenta)' }}>
                &Sigma;d&sup2; = {calc.sumDSquared}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Formula Calculation Box */}
      <div
        style={{
          background: 'var(--ds-bg-core)',
          padding: '1.25rem',
          borderRadius: '4px',
          borderLeft: '4px solid var(--ds-teal)',
          marginBottom: '1rem',
          textAlign: 'center',
        }}
      >
        <div style={{ fontSize: '0.8125rem', color: 'var(--ds-text-muted)', marginBottom: '4px' }}>
          Exact Formula (No Ties): rs = 1 - [6 &times; &Sigma;d&sup2;] / [n(n&sup2; - 1)]
        </div>
        <div style={{ fontSize: '1.125rem', fontFamily: 'var(--ds-font-mono)', fontWeight: 600, color: 'var(--ds-text-primary)' }}>
          rs = 1 - [6 &times; {calc.sumDSquared}] / [5(25 - 1)] = 1 - {6 * calc.sumDSquared} / 120 = 1 - {((6 * calc.sumDSquared) / 120).toFixed(3)}
        </div>
        <div style={{ fontSize: '1.75rem', fontFamily: 'var(--ds-font-mono)', fontWeight: 700, color: 'var(--ds-teal)', marginTop: '8px' }}>
          rs = {rSpearman !== undefined ? (rSpearman > 0 ? `+${rSpearman.toFixed(3)}` : rSpearman.toFixed(3)) : 'Undefined'}
        </div>
      </div>

      {/* Tie Handling Caveat */}
      <div style={{ fontSize: '0.8125rem', color: 'var(--ds-text-secondary)', background: 'var(--ds-bg-core)', padding: '0.875rem', borderRadius: '4px', border: '1px solid var(--ds-border-subtle)' }}>
        <strong>Important Statistical Rule for Ties:</strong> When observations share identical scores, they receive the average (mid-rank) of the tied spots. In that case, the shortcut formula 1 - 6&Sigma;d&sup2; / [n(n&sup2;-1)] cannot be applied indiscriminately; instead, compute the full Pearson correlation on the mid-ranked values (as implemented in our tested engine).
      </div>
    </div>
  );
}
