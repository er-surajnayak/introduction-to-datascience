'use client';

import React, { useState } from 'react';
import { Button, Tag, ProgressIndicator, ProgressStep } from '@carbon/react';
import { ChevronLeft, ChevronRight, Reset, Calculator, Checkmark } from '@carbon/icons-react';
import { pearsonCorrelation, mean } from '@/lib/correlationStats';

interface RowCalc {
  student: string;
  x: number;
  y: number;
  devX: number;
  devY: number;
  product: number;
  sqDevX: number;
  sqDevY: number;
}

const RAW_ROWS = [
  { student: 'A', x: 1, y: 40 },
  { student: 'B', x: 2, y: 50 },
  { student: 'C', x: 3, y: 55 },
  { student: 'D', x: 4, y: 70 },
  { student: 'E', x: 5, y: 85 },
];

export function PearsonCalculationMachine() {
  const [stage, setStage] = useState<number>(0);
  const [showExplanation, setShowExplanation] = useState<boolean>(true);

  const meanX = mean(RAW_ROWS.map((r) => r.x));
  const meanY = mean(RAW_ROWS.map((r) => r.y));

  const tableData: RowCalc[] = RAW_ROWS.map((r) => {
    const devX = r.x - meanX;
    const devY = r.y - meanY;
    return {
      student: r.student,
      x: r.x,
      y: r.y,
      devX,
      devY,
      product: devX * devY,
      sqDevX: devX * devX,
      sqDevY: devY * devY,
    };
  });

  const sumDevX = tableData.reduce((acc, r) => acc + r.devX, 0);
  const sumDevY = tableData.reduce((acc, r) => acc + r.devY, 0);
  const sumProduct = tableData.reduce((acc, r) => acc + r.product, 0);
  const sumSqX = tableData.reduce((acc, r) => acc + r.sqDevX, 0);
  const sumSqY = tableData.reduce((acc, r) => acc + r.sqDevY, 0);

  const denom = Math.sqrt(sumSqX * sumSqY);
  const finalR = pearsonCorrelation(RAW_ROWS.map((r) => r.x), RAW_ROWS.map((r) => r.y)) ?? 0;

  const STAGES = [
    {
      title: '1. Raw Paired Dataset',
      subtitle: 'Inspect paired study hours (X) and examination marks (Y) for 5 students.',
      explanation: 'We begin with 5 paired observations. Notice both variables vary positively.',
      activeCols: ['student', 'x', 'y'],
    },
    {
      title: '2. Compute Arithmetic Means',
      subtitle: `Mean X = (1+2+3+4+5)/5 = ${meanX} | Mean Y = (40+50+55+70+85)/5 = ${meanY}`,
      explanation: `Calculate average of X and Y. Deviation centers will anchor at Mean X = ${meanX} and Mean Y = ${meanY}.`,
      activeCols: ['x', 'y'],
    },
    {
      title: '3. Calculate X Deviations',
      subtitle: `Column (X - ${meanX}): subtract ${meanX} from every X value.`,
      explanation: `For Student A: 1 - 3 = -2. For Student E: 5 - 3 = +2. Notice sum of deviations always equals 0!`,
      activeCols: ['x', 'devX'],
    },
    {
      title: '4. Calculate Y Deviations',
      subtitle: `Column (Y - ${meanY}): subtract ${meanY} from every Y value.`,
      explanation: `For Student A: 40 - 60 = -20. For Student E: 85 - 60 = +25. Notice sum of Y deviations also equals 0!`,
      activeCols: ['y', 'devY'],
    },
    {
      title: '5. Cross Products of Deviations',
      subtitle: 'Multiply (X - mean_X) * (Y - mean_Y) for each paired observation.',
      explanation:
        'When both deviations are negative, their product is positive ((-2) * (-20) = +40). When both are positive, product is positive ((+2) * (+25) = +50).',
      activeCols: ['devX', 'devY', 'product'],
    },
    {
      title: '6. Sum of Squared X Deviations',
      subtitle: 'Compute (X - mean_X)^2 for each row.',
      explanation: `(-2)^2 = 4, (-1)^2 = 1, (0)^2 = 0, (1)^2 = 1, (2)^2 = 4. Sum of squares = ${sumSqX}.`,
      activeCols: ['devX', 'sqDevX'],
    },
    {
      title: '7. Sum of Squared Y Deviations',
      subtitle: 'Compute (Y - mean_Y)^2 for each row.',
      explanation: `(-20)^2 = 400, (-10)^2 = 100, (-5)^2 = 25, (10)^2 = 100, (25)^2 = 625. Sum of squares = ${sumSqY}.`,
      activeCols: ['devY', 'sqDevY'],
    },
    {
      title: '8. Summation of Totals',
      subtitle: `Sum Products = ${sumProduct} | Sum X_dev^2 = ${sumSqX} | Sum Y_dev^2 = ${sumSqY}`,
      explanation: 'We now have the three key numerical sums required for the Pearson formula.',
      activeCols: ['product', 'sqDevX', 'sqDevY'],
    },
    {
      title: '9. Denominator Standardization',
      subtitle: `sqrt(Sum X_dev^2 * Sum Y_dev^2) = sqrt(${sumSqX} * ${sumSqY}) = sqrt(${sumSqX * sumSqY}) = ${denom.toFixed(4)}`,
      explanation: 'The denominator standardizes the cross-product sum into a dimensionless scale bounded by [-1, +1].',
      activeCols: ['sqDevX', 'sqDevY'],
    },
    {
      title: '10. Final Pearson Coefficient r',
      subtitle: `r = ${sumProduct} / ${denom.toFixed(4)} = +${finalR.toFixed(5)} (~ +0.984)`,
      explanation:
        'Result: An exceptionally strong positive linear association. Students who studied more hours scored systematically higher marks in this illustrative cohort.',
      activeCols: ['product', 'sqDevX', 'sqDevY'],
    },
  ];

  const currentStageInfo = STAGES[stage];

  const isColActive = (colKey: string) => currentStageInfo.activeCols.includes(colKey);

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
          <Tag type="teal" size="md">Section 3.4.8</Tag>
          <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--ds-text-primary)' }}>
            Pearson Calculation Machine: 10-Stage Numerical Breakdown
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Tag type="blue" size="sm">
            Stage {stage + 1} of {STAGES.length}
          </Tag>
          <Button
            size="sm"
            kind="ghost"
            renderIcon={Reset}
            onClick={() => setStage(0)}
          >
            Reset
          </Button>
        </div>
      </div>

      <p style={{ fontSize: '0.9375rem', color: 'var(--ds-text-secondary)', lineHeight: 1.5, marginBottom: '1.25rem' }}>
        Step through the mathematical machinery of the sample Pearson formula. Observe how columns illuminate and calculate sequentially.
      </p>

      {/* Progress Indicator */}
      <div style={{ marginBottom: '1.5rem', overflowX: 'auto', paddingBottom: '6px' }}>
        <ProgressIndicator currentIndex={stage} style={{ minWidth: '700px' }}>
          {STAGES.map((s, idx) => (
            <ProgressStep
              key={idx}
              label={`S${idx + 1}`}
              description={s.title.split('. ')[1]}
              onClick={() => setStage(idx)}
            />
          ))}
        </ProgressIndicator>
      </div>

      {/* Stage Banner */}
      <div
        style={{
          background: 'var(--ds-bg-core)',
          padding: '1.25rem',
          borderRadius: '4px',
          borderLeft: '4px solid var(--ds-teal)',
          marginBottom: '1.5rem',
        }}
      >
        <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--ds-text-primary)', marginBottom: '4px' }}>
          {currentStageInfo.title}
        </div>
        <div style={{ fontSize: '0.875rem', fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-blue)', marginBottom: '8px' }}>
          {currentStageInfo.subtitle}
        </div>
        {showExplanation && (
          <p style={{ margin: 0, fontSize: '0.8125rem', color: 'var(--ds-text-secondary)', lineHeight: 1.5 }}>
            {currentStageInfo.explanation}
          </p>
        )}
      </div>

      {/* The Calculation Table */}
      <div style={{ overflowX: 'auto', marginBottom: '1.5rem' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8125rem', textAlign: 'center' }}>
          <thead>
            <tr style={{ background: 'var(--ds-bg-core)', borderBottom: '2px solid var(--ds-border-strong)' }}>
              <th style={{ padding: '10px', color: isColActive('student') ? 'var(--ds-blue)' : 'var(--ds-text-muted)' }}>Student</th>
              <th style={{ padding: '10px', color: isColActive('x') ? 'var(--ds-teal)' : 'var(--ds-text-muted)', background: isColActive('x') ? 'rgba(15, 98, 254, 0.08)' : undefined }}>
                X (Hours)
              </th>
              <th style={{ padding: '10px', color: isColActive('y') ? 'var(--ds-teal)' : 'var(--ds-text-muted)', background: isColActive('y') ? 'rgba(15, 98, 254, 0.08)' : undefined }}>
                Y (Marks)
              </th>
              <th style={{ padding: '10px', color: isColActive('devX') ? 'var(--ds-blue)' : 'var(--ds-text-muted)', background: isColActive('devX') ? 'rgba(15, 98, 254, 0.12)' : undefined }}>
                X - 3
              </th>
              <th style={{ padding: '10px', color: isColActive('devY') ? 'var(--ds-blue)' : 'var(--ds-text-muted)', background: isColActive('devY') ? 'rgba(15, 98, 254, 0.12)' : undefined }}>
                Y - 60
              </th>
              <th style={{ padding: '10px', color: isColActive('product') ? 'var(--ds-purple)' : 'var(--ds-text-muted)', background: isColActive('product') ? 'rgba(165, 110, 255, 0.12)' : undefined }}>
                Product (devX * devY)
              </th>
              <th style={{ padding: '10px', color: isColActive('sqDevX') ? 'var(--ds-magenta)' : 'var(--ds-text-muted)', background: isColActive('sqDevX') ? 'rgba(238, 83, 150, 0.12)' : undefined }}>
                (X - 3)&sup2;
              </th>
              <th style={{ padding: '10px', color: isColActive('sqDevY') ? 'var(--ds-magenta)' : 'var(--ds-text-muted)', background: isColActive('sqDevY') ? 'rgba(238, 83, 150, 0.12)' : undefined }}>
                (Y - 60)&sup2;
              </th>
            </tr>
          </thead>
          <tbody>
            {tableData.map((row) => (
              <tr key={row.student} style={{ borderBottom: '1px solid var(--ds-border-subtle)' }}>
                <td style={{ padding: '8px', fontWeight: 600 }}>{row.student}</td>
                <td style={{ padding: '8px', fontFamily: 'var(--ds-font-mono)', background: isColActive('x') ? 'rgba(15, 98, 254, 0.04)' : undefined }}>
                  {row.x}
                </td>
                <td style={{ padding: '8px', fontFamily: 'var(--ds-font-mono)', background: isColActive('y') ? 'rgba(15, 98, 254, 0.04)' : undefined }}>
                  {row.y}
                </td>
                <td style={{ padding: '8px', fontFamily: 'var(--ds-font-mono)', fontWeight: stage >= 2 ? 600 : 400, color: stage >= 2 ? 'var(--ds-text-primary)' : 'var(--ds-text-muted)', background: isColActive('devX') ? 'rgba(15, 98, 254, 0.08)' : undefined }}>
                  {stage >= 2 ? (row.devX > 0 ? `+${row.devX}` : row.devX) : '—'}
                </td>
                <td style={{ padding: '8px', fontFamily: 'var(--ds-font-mono)', fontWeight: stage >= 3 ? 600 : 400, color: stage >= 3 ? 'var(--ds-text-primary)' : 'var(--ds-text-muted)', background: isColActive('devY') ? 'rgba(15, 98, 254, 0.08)' : undefined }}>
                  {stage >= 3 ? (row.devY > 0 ? `+${row.devY}` : row.devY) : '—'}
                </td>
                <td style={{ padding: '8px', fontFamily: 'var(--ds-font-mono)', fontWeight: stage >= 4 ? 600 : 400, color: stage >= 4 ? 'var(--ds-purple)' : 'var(--ds-text-muted)', background: isColActive('product') ? 'rgba(165, 110, 255, 0.08)' : undefined }}>
                  {stage >= 4 ? row.product : '—'}
                </td>
                <td style={{ padding: '8px', fontFamily: 'var(--ds-font-mono)', fontWeight: stage >= 5 ? 600 : 400, color: stage >= 5 ? 'var(--ds-magenta)' : 'var(--ds-text-muted)', background: isColActive('sqDevX') ? 'rgba(238, 83, 150, 0.08)' : undefined }}>
                  {stage >= 5 ? row.sqDevX : '—'}
                </td>
                <td style={{ padding: '8px', fontFamily: 'var(--ds-font-mono)', fontWeight: stage >= 6 ? 600 : 400, color: stage >= 6 ? 'var(--ds-magenta)' : 'var(--ds-text-muted)', background: isColActive('sqDevY') ? 'rgba(238, 83, 150, 0.08)' : undefined }}>
                  {stage >= 6 ? row.sqDevY : '—'}
                </td>
              </tr>
            ))}
            {/* Totals Row */}
            <tr style={{ background: 'var(--ds-bg-core)', fontWeight: 700, borderTop: '2px solid var(--ds-border-strong)' }}>
              <td style={{ padding: '10px' }}>Total (&Sigma;)</td>
              <td style={{ padding: '10px', fontFamily: 'var(--ds-font-mono)' }}>15 (Mean=3)</td>
              <td style={{ padding: '10px', fontFamily: 'var(--ds-font-mono)' }}>300 (Mean=60)</td>
              <td style={{ padding: '10px', fontFamily: 'var(--ds-font-mono)' }}>{stage >= 2 ? sumDevX : '—'}</td>
              <td style={{ padding: '10px', fontFamily: 'var(--ds-font-mono)' }}>{stage >= 3 ? sumDevY : '—'}</td>
              <td style={{ padding: '10px', fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-purple)' }}>{stage >= 7 ? sumProduct : '—'}</td>
              <td style={{ padding: '10px', fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-magenta)' }}>{stage >= 7 ? sumSqX : '—'}</td>
              <td style={{ padding: '10px', fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-magenta)' }}>{stage >= 7 ? sumSqY : '—'}</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Formula Quotient Display for Stages 8-10 */}
      {stage >= 8 && (
        <div
          style={{
            background: 'var(--ds-bg-core)',
            padding: '1.25rem',
            borderRadius: '4px',
            border: '1px solid var(--ds-border-subtle)',
            marginBottom: '1.5rem',
            textAlign: 'center',
          }}
        >
          <div style={{ fontSize: '0.8125rem', color: 'var(--ds-text-muted)', marginBottom: '8px' }}>
            Formula Substitution:
          </div>
          <div style={{ fontSize: '1.25rem', fontFamily: 'var(--ds-font-mono)', fontWeight: 700, color: 'var(--ds-text-primary)' }}>
            r = {sumProduct} / &radic;({sumSqX} &times; {sumSqY}) = {sumProduct} / &radic;({sumSqX * sumSqY}) = {sumProduct} / {denom.toFixed(3)}
          </div>
          <div style={{ fontSize: '1.5rem', fontFamily: 'var(--ds-font-mono)', fontWeight: 700, color: 'var(--ds-teal)', marginTop: '8px' }}>
            r &asymp; +{finalR.toFixed(5)}
          </div>
        </div>
      )}

      {/* Navigation Controls */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
        <Button
          size="sm"
          kind="secondary"
          renderIcon={ChevronLeft}
          disabled={stage === 0}
          onClick={() => setStage((prev) => Math.max(0, prev - 1))}
        >
          Previous Stage
        </Button>

        <Button
          size="sm"
          kind="ghost"
          onClick={() => setShowExplanation((prev) => !prev)}
        >
          {showExplanation ? 'Hide Explanation' : 'Show Explanation'}
        </Button>

        <Button
          size="sm"
          kind="primary"
          renderIcon={stage === STAGES.length - 1 ? Checkmark : ChevronRight}
          disabled={stage === STAGES.length - 1}
          onClick={() => setStage((prev) => Math.min(STAGES.length - 1, prev + 1))}
        >
          {stage === STAGES.length - 1 ? 'Calculation Complete' : 'Next Stage'}
        </Button>
      </div>
    </div>
  );
}
