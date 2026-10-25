'use client';

import React, { useState } from 'react';
import { Tag, Button } from '@carbon/react';
import { HeatMap, Code } from '@carbon/icons-react';
import { correlationMatrix, correlationStrengthLabel } from '@/lib/correlationStats';

const COLS = [
  { name: 'StudyHours', values: [1, 2, 3, 4, 5, 6, 7] },
  { name: 'Marks', values: [42, 50, 55, 65, 70, 82, 86] },
  { name: 'Attendance', values: [65, 72, 68, 80, 82, 90, 95] },
  { name: 'ScreenTime', values: [7, 6, 6, 5, 4, 3, 2] },
];

/**
 * Maps r in [-1, +1] to coolwarm diverging color
 * -1.0 => #0f62fe (cool blue)
 *  0.0 => #8d8d8d (neutral gray)
 * +1.0 => #da1e28 (warm red)
 */
function getCoolwarmColor(r: number | undefined): string {
  if (r === undefined) return '#393939';
  if (r >= 0) {
    const alpha = Math.min(1, Math.max(0.1, r));
    return `rgba(218, 30, 40, ${alpha})`;
  } else {
    const alpha = Math.min(1, Math.max(0.1, Math.abs(r)));
    return `rgba(15, 98, 254, ${alpha})`;
  }
}

export function CorrelationHeatmapCellInspector() {
  const [selectedCell, setSelectedCell] = useState<{ r: number; c: number }>({ r: 0, c: 1 });
  const [showCode, setShowCode] = useState(false);

  const { names, matrix } = correlationMatrix(COLS, 'pearson');
  const activeR = matrix[selectedCell.r][selectedCell.c];
  const info = correlationStrengthLabel(activeR);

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
          <Tag type="red" size="md">Section 3.4.17</Tag>
          <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--ds-text-primary)' }}>
            Seaborn Correlation Heatmap Cell Inspector
          </span>
        </div>
        <Button
          size="sm"
          kind="ghost"
          renderIcon={Code}
          onClick={() => setShowCode(!showCode)}
        >
          {showCode ? 'Hide Python Code' : 'View Seaborn Code'}
        </Button>
      </div>

      <p style={{ fontSize: '0.9375rem', color: 'var(--ds-text-secondary)', lineHeight: 1.5, marginBottom: '1.25rem' }}>
        Click any cell in the annotated Seaborn-style heatmap. The diverging &apos;coolwarm&apos; colormap visualizes positive associations in warm tones (+1.0) and negative associations in cool tones (-1.0).
      </p>

      {/* Code Toggle */}
      {showCode && (
        <div style={{ background: '#161616', padding: '1rem', borderRadius: '4px', marginBottom: '1.25rem', fontFamily: 'var(--ds-font-mono)', fontSize: '0.8125rem', color: '#f4f4f4' }}>
          <pre style={{ margin: 0 }}>
{`import pandas as pd
import seaborn as sns
import matplotlib.pyplot as plt

df = pd.DataFrame({
    "StudyHours": [1, 2, 3, 4, 5, 6, 7],
    "Marks": [42, 50, 55, 65, 70, 82, 86],
    "Attendance": [65, 72, 68, 80, 82, 90, 95],
    "ScreenTime": [7, 6, 6, 5, 4, 3, 2]
})

corr = df.corr(numeric_only=True)
sns.heatmap(corr, annot=True, cmap="coolwarm", vmin=-1.0, vmax=1.0)`}
          </pre>
        </div>
      )}

      {/* Heatmap Grid & Inspector */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '1.25rem' }}>
        {/* Heatmap Grid */}
        <div style={{ background: 'var(--ds-bg-core)', padding: '1.25rem', borderRadius: '4px', border: '1px solid var(--ds-border-subtle)', overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '4px', textAlign: 'center' }}>
            <thead>
              <tr>
                <th style={{ width: '90px' }}></th>
                {names.map((colName) => (
                  <th key={colName} style={{ fontSize: '0.6875rem', color: 'var(--ds-text-muted)', padding: '4px', textTransform: 'uppercase' }}>
                    {colName}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {matrix.map((rowVals, rIdx) => (
                <tr key={names[rIdx]}>
                  <td style={{ fontSize: '0.6875rem', fontWeight: 600, color: 'var(--ds-text-muted)', textAlign: 'right', paddingRight: '8px' }}>
                    {names[rIdx]}
                  </td>
                  {rowVals.map((val, cIdx) => {
                    const isSelected = selectedCell.r === rIdx && selectedCell.c === cIdx;
                    return (
                      <td
                        key={cIdx}
                        onClick={() => setSelectedCell({ r: rIdx, c: cIdx })}
                        style={{
                          background: getCoolwarmColor(val),
                          padding: '12px 6px',
                          borderRadius: '3px',
                          cursor: 'pointer',
                          fontFamily: 'var(--ds-font-mono)',
                          fontSize: '0.8125rem',
                          fontWeight: 700,
                          color: '#ffffff',
                          border: isSelected ? '2px solid #ffffff' : '1px solid transparent',
                          boxShadow: isSelected ? '0 0 6px rgba(0,0,0,0.5)' : undefined,
                        }}
                      >
                        {val !== undefined ? (val > 0 && rIdx !== cIdx ? `+${val.toFixed(2)}` : val.toFixed(2)) : '—'}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Selected Cell Inspection Panel */}
        <div style={{ background: 'var(--ds-bg-core)', padding: '1.25rem', borderRadius: '4px', border: '1px solid var(--ds-border-subtle)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--ds-text-muted)', textTransform: 'uppercase', marginBottom: '4px' }}>
            Cell Coordinate ({names[selectedCell.r]}, {names[selectedCell.c]})
          </div>
          <div style={{ fontSize: '1.75rem', fontFamily: 'var(--ds-font-mono)', fontWeight: 700, color: activeR !== undefined && activeR > 0 ? 'var(--ds-magenta)' : 'var(--ds-blue)', marginBottom: '8px' }}>
            r = {activeR !== undefined ? (activeR > 0 && selectedCell.r !== selectedCell.c ? `+${activeR.toFixed(4)}` : activeR.toFixed(4)) : 'Undefined'}
          </div>

          <div style={{ marginBottom: '8px' }}>
            <Tag type={selectedCell.r === selectedCell.c ? 'gray' : activeR !== undefined && activeR > 0 ? 'red' : 'blue'} size="md">
              {selectedCell.r === selectedCell.c ? 'Diagonal Baseline' : info.label}
            </Tag>
          </div>

          <p style={{ margin: 0, fontSize: '0.8125rem', color: 'var(--ds-text-secondary)', lineHeight: 1.5 }}>
            {selectedCell.r === selectedCell.c
              ? 'Diagonal entries represent the correlation of a feature with itself (r = 1.0).'
              : activeR !== undefined && activeR > 0.8
              ? 'Strong warm color encoding signifies strong co-movement. Screen time and study hours are strongly inversely coupled.'
              : info.description}
          </p>
        </div>
      </div>
    </div>
  );
}
