'use client';

import React, { useState } from 'react';
import { Tag, Button } from '@carbon/react';
import { Grid, TableSplit } from '@carbon/icons-react';
import { correlationMatrix, correlationStrengthLabel } from '@/lib/correlationStats';

const COLS = [
  { name: 'StudyHours', values: [2, 3, 4, 5, 6, 3, 7, 8, 4, 6] },
  { name: 'Marks', values: [45, 52, 60, 68, 76, 55, 85, 92, 62, 79] },
  { name: 'Attendance', values: [65, 70, 75, 80, 85, 72, 90, 95, 76, 88] },
  { name: 'SleepHours', values: [5, 6, 6, 7, 7, 5, 8, 8, 6, 7] },
  { name: 'ScreenTime', values: [8, 7, 6, 5, 4, 8, 3, 2, 7, 4] },
];

export function CorrelationMatrixExplorer() {
  const [selectedCell, setSelectedCell] = useState<{ row: number; col: number }>({ row: 0, col: 1 });

  const { names, matrix } = correlationMatrix(COLS, 'pearson');

  const varX = names[selectedCell.row];
  const varY = names[selectedCell.col];
  const rVal = matrix[selectedCell.row][selectedCell.col];
  const info = correlationStrengthLabel(rVal);

  const xData = COLS[selectedCell.row].values;
  const yData = COLS[selectedCell.col].values;

  // Mini scatter projection
  const width = 360;
  const height = 220;
  const padding = 35;
  const minX = Math.min(...xData) * 0.8;
  const maxX = Math.max(...xData) * 1.1;
  const minY = Math.min(...yData) * 0.8;
  const maxY = Math.max(...yData) * 1.1;

  const toX = (x: number) => padding + ((x - minX) / (maxX - minX)) * (width - 2 * padding);
  const toY = (y: number) => height - padding - ((y - minY) / (maxY - minY)) * (height - 2 * padding);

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
          <Tag type="blue" size="md">Section 3.4.16</Tag>
          <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--ds-text-primary)' }}>
            Correlation Matrix Explorer: Pairwise Co-Movement
          </span>
        </div>
        <span style={{ fontSize: '0.75rem', fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-text-muted)' }}>
          5 &times; 5 Symmetric Matrix
        </span>
      </div>

      <p style={{ fontSize: '0.9375rem', color: 'var(--ds-text-secondary)', lineHeight: 1.5, marginBottom: '1.25rem' }}>
        Click any cell in the correlation matrix to inspect the pair. Notice: (1) diagonals are always 1.0, (2) the matrix is symmetrical (R_ij = R_ji), and (3) off-diagonals reflect specific pairwise linear alignment.
      </p>

      {/* Grid: Matrix Table + Cell Inspector Panel */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem', marginBottom: '1.25rem' }}>
        {/* Matrix Table */}
        <div style={{ overflowX: 'auto', background: 'var(--ds-bg-core)', padding: '1rem', borderRadius: '4px', border: '1px solid var(--ds-border-subtle)' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8125rem', textAlign: 'center' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid var(--ds-border-strong)' }}>
                <th style={{ padding: '8px', textAlign: 'left', color: 'var(--ds-text-muted)' }}>Feature</th>
                {names.map((name) => (
                  <th key={name} style={{ padding: '8px', color: 'var(--ds-text-primary)', fontSize: '0.75rem' }}>
                    {name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {matrix.map((row, rIdx) => (
                <tr key={names[rIdx]} style={{ borderBottom: '1px solid var(--ds-border-subtle)' }}>
                  <td style={{ padding: '8px', textAlign: 'left', fontWeight: 600, color: 'var(--ds-text-primary)', fontSize: '0.75rem' }}>
                    {names[rIdx]}
                  </td>
                  {row.map((val, cIdx) => {
                    const isSelected = selectedCell.row === rIdx && selectedCell.col === cIdx;
                    const isDiagonal = rIdx === cIdx;
                    return (
                      <td
                        key={cIdx}
                        onClick={() => setSelectedCell({ row: rIdx, col: cIdx })}
                        style={{
                          padding: '8px',
                          fontFamily: 'var(--ds-font-mono)',
                          fontSize: '0.8125rem',
                          cursor: 'pointer',
                          fontWeight: isSelected ? 700 : isDiagonal ? 600 : 400,
                          background: isSelected
                            ? 'var(--ds-blue)'
                            : isDiagonal
                            ? 'rgba(15, 98, 254, 0.08)'
                            : undefined,
                          color: isSelected
                            ? '#ffffff'
                            : val !== undefined && val < 0
                            ? 'var(--ds-magenta)'
                            : val !== undefined && val > 0.7 && !isDiagonal
                            ? 'var(--ds-teal)'
                            : 'var(--ds-text-primary)',
                          borderRadius: isSelected ? '3px' : undefined,
                        }}
                      >
                        {val !== undefined ? (val > 0 && !isDiagonal ? `+${val.toFixed(2)}` : val.toFixed(2)) : '—'}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Selected Cell Inspector */}
        <div
          style={{
            background: 'var(--ds-bg-core)',
            padding: '1.25rem',
            borderRadius: '4px',
            border: '1px solid var(--ds-border-subtle)',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--ds-text-primary)' }}>
              {varX} vs. {varY}
            </span>
            <Tag type={rVal !== undefined && rVal > 0 ? 'teal' : 'magenta'} size="sm">
              {info.strength.toUpperCase()}
            </Tag>
          </div>

          <div style={{ fontSize: '1.5rem', fontFamily: 'var(--ds-font-mono)', fontWeight: 700, color: rVal !== undefined && rVal > 0 ? 'var(--ds-teal)' : 'var(--ds-magenta)', marginBottom: '8px' }}>
            r = {rVal !== undefined ? (rVal > 0 && selectedCell.row !== selectedCell.col ? `+${rVal.toFixed(4)}` : rVal.toFixed(4)) : 'Undefined'}
          </div>

          {/* Mini Bivariate Scatter */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '8px' }}>
            <svg viewBox={`0 0 ${width} ${height}`} style={{ width: '100%', maxWidth: '360px', height: 'auto', overflow: 'visible' }}>
              <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="var(--ds-border-strong)" strokeWidth="1.5" />
              <line x1={padding} y1={padding} x2={padding} y2={height - padding} stroke="var(--ds-border-strong)" strokeWidth="1.5" />

              {xData.map((xVal, idx) => (
                <circle
                  key={idx}
                  cx={toX(xVal)}
                  cy={toY(yData[idx])}
                  r="4.5"
                  fill="var(--ds-teal)"
                  stroke="var(--ds-bg-core)"
                  strokeWidth="1.5"
                />
              ))}

              <text x={width / 2} y={height - 6} textAnchor="middle" fill="var(--ds-text-muted)" fontSize="9" fontWeight="600">
                {varX}
              </text>
              <text x={-height / 2} y={12} transform="rotate(-90)" textAnchor="middle" fill="var(--ds-text-muted)" fontSize="9" fontWeight="600">
                {varY}
              </text>
            </svg>
          </div>

          <p style={{ margin: 0, fontSize: '0.8125rem', color: 'var(--ds-text-secondary)', lineHeight: 1.4 }}>
            {selectedCell.row === selectedCell.col
              ? 'Diagonal Cell: Any non-constant variable has a perfect correlation of 1.0 with itself.'
              : info.description}
          </p>
        </div>
      </div>
    </div>
  );
}
