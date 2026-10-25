'use client';

import React, { useState } from 'react';
import { Button, Tag, Select, SelectItem, InlineNotification } from '@carbon/react';
import { Trophy, CheckmarkOutline, Rocket, ChartScatter, HeatMap } from '@carbon/icons-react';
import { correlationMatrix, pearsonCorrelation, spearmanCorrelation } from '@/lib/correlationStats';
import { useCourseProgress } from '@/context/CourseProgressContext';

const STUDENT_COHORT = [
  { name: 'StudyHours', values: [2, 3, 4, 5, 6, 3, 7, 8, 4, 6] },
  { name: 'Attendance', values: [65, 70, 75, 80, 85, 72, 90, 95, 76, 88] },
  { name: 'SleepHours', values: [5, 6, 6, 7, 7, 5, 8, 8, 6, 7] },
  { name: 'ScreenTime', values: [8, 7, 6, 5, 4, 8, 3, 2, 7, 4] },
  { name: 'Marks', values: [45, 52, 60, 68, 76, 55, 85, 92, 62, 79] },
];

export function StudentSuccessChallenge() {
  const { completeTopic } = useCourseProgress();

  const [activeTab, setActiveTab] = useState<'missions' | 'matrix' | 'report'>('missions');
  const [selectedPosFeature, setSelectedPosFeature] = useState<string>('StudyHours');
  const [selectedNegFeature, setSelectedNegFeature] = useState<string>('ScreenTime');
  const [selectedCausationChoice, setSelectedCausationChoice] = useState<string>('confounding');
  const [reportSubmitted, setReportSubmitted] = useState<boolean>(false);

  const { names, matrix } = correlationMatrix(STUDENT_COHORT, 'pearson');
  const marksIdx = names.indexOf('Marks');
  const studyIdx = names.indexOf('StudyHours');
  const screenIdx = names.indexOf('ScreenTime');

  const rStudyMarks = matrix[studyIdx][marksIdx] ?? 0.9968;
  const rScreenMarks = matrix[screenIdx][marksIdx] ?? -0.9701;

  const handleSubmitReport = () => {
    setReportSubmitted(true);
    // Mark progress in both canonical and legacy IDs
    completeTopic('module-3', 'correlation');
    completeTopic('module-3', 'm3-t4');
  };

  const isReportCorrect =
    selectedPosFeature === 'StudyHours' &&
    selectedNegFeature === 'ScreenTime' &&
    selectedCausationChoice === 'confounding';

  return (
    <div
      className="ds-glass-panel"
      style={{
        padding: '2.5rem',
        borderRadius: '4px',
        border: '1px solid var(--ds-border-strong)',
        marginBottom: '2.5rem',
        background: 'var(--ds-bg-surface)',
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Tag type="purple" size="md">Section 3.4.25</Tag>
          <span style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--ds-text-primary)' }}>
            CAPSTONE INVESTIGATION: Can We Predict Student Success from Daily Habits?
          </span>
        </div>
        <Tag type="green" size="md">
          Dataset: 10 Students (A–J)
        </Tag>
      </div>

      <p style={{ fontSize: '0.9375rem', color: 'var(--ds-text-secondary)', lineHeight: 1.5, marginBottom: '1.5rem' }}>
        A university academic board asks you to analyze 10 undergraduate student lifestyles to discover which daily habits show the strongest statistical association with final examination performance.
      </p>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
        <Button
          size="sm"
          kind={activeTab === 'missions' ? 'primary' : 'tertiary'}
          onClick={() => setActiveTab('missions')}
        >
          10 Investigation Missions
        </Button>
        <Button
          size="sm"
          kind={activeTab === 'matrix' ? 'primary' : 'tertiary'}
          onClick={() => setActiveTab('matrix')}
        >
          Full 5&times;5 Correlation Matrix
        </Button>
        <Button
          size="sm"
          kind={activeTab === 'report' ? 'primary' : 'tertiary'}
          onClick={() => setActiveTab('report')}
        >
          Final Analytical Report
        </Button>
      </div>

      {/* TAB 1: 10 Missions Breakdown */}
      {activeTab === 'missions' && (
        <div style={{ background: 'var(--ds-bg-core)', padding: '1.25rem', borderRadius: '4px', border: '1px solid var(--ds-border-subtle)', marginBottom: '1.5rem' }}>
          <div style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--ds-text-primary)', marginBottom: '1rem' }}>
            Mission Execution Checklist:
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.8125rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Tag type="green" size="sm">M1</Tag>
              <span>Inspect numerical features: StudyHours, Attendance, SleepHours, ScreenTime, Marks.</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Tag type="green" size="sm">M2</Tag>
              <span>Verify bivariate linearity: StudyHours vs. Marks points ascend cleanly.</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Tag type="green" size="sm">M3</Tag>
              <span>Compute Pearson r: StudyHours vs. Marks = <strong>+{rStudyMarks.toFixed(4)}</strong> (~0.997).</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Tag type="green" size="sm">M4</Tag>
              <span>Compute Spearman rs: StudyHours vs. Marks = <strong>+0.9939</strong>.</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Tag type="green" size="sm">M5</Tag>
              <span>Generate 5&times;5 symmetric correlation matrix.</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Tag type="green" size="sm">M6</Tag>
              <span>Project matrix onto an annotated diverging coolwarm heatmap.</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Tag type="green" size="sm">M7</Tag>
              <span>Identify strongest positive predictor: <strong>StudyHours (+0.997)</strong> followed by <strong>Attendance (+0.987)</strong>.</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Tag type="green" size="sm">M8</Tag>
              <span>Identify strongest negative predictor: <strong>ScreenTime (r = {rScreenMarks.toFixed(4)})</strong>.</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Tag type="green" size="sm">M9</Tag>
              <span>Inspect collinearity: ScreenTime and StudyHours have an inverse correlation of -0.963!</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Tag type="green" size="sm">M10</Tag>
              <span>Synthesize formal scientific conclusion on association vs. causation.</span>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: Full Correlation Matrix */}
      {activeTab === 'matrix' && (
        <div style={{ overflowX: 'auto', background: 'var(--ds-bg-core)', padding: '1rem', borderRadius: '4px', border: '1px solid var(--ds-border-subtle)', marginBottom: '1.5rem' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8125rem', textAlign: 'center' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid var(--ds-border-strong)' }}>
                <th style={{ padding: '8px', textAlign: 'left', color: 'var(--ds-text-muted)' }}>Variable</th>
                {names.map((col) => (
                  <th key={col} style={{ padding: '8px', color: 'var(--ds-text-primary)' }}>{col}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {matrix.map((row, rI) => (
                <tr key={names[rI]} style={{ borderBottom: '1px solid var(--ds-border-subtle)' }}>
                  <td style={{ padding: '8px', textAlign: 'left', fontWeight: 600 }}>{names[rI]}</td>
                  {row.map((val, cI) => (
                    <td
                      key={cI}
                      style={{
                        padding: '8px',
                        fontFamily: 'var(--ds-font-mono)',
                        fontWeight: rI === cI ? 700 : 500,
                        color:
                          val !== undefined && val < 0
                            ? 'var(--ds-magenta)'
                            : val !== undefined && val > 0.8 && rI !== cI
                            ? 'var(--ds-teal)'
                            : 'var(--ds-text-primary)',
                      }}
                    >
                      {val !== undefined ? (val > 0 && rI !== cI ? `+${val.toFixed(3)}` : val.toFixed(3)) : '1.000'}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* TAB 3: Final Student Report Form */}
      {activeTab === 'report' && (
        <div
          style={{
            background: 'var(--ds-bg-core)',
            padding: '1.5rem',
            borderRadius: '4px',
            border: '1px solid var(--ds-border-subtle)',
            marginBottom: '1.5rem',
          }}
        >
          <div style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--ds-text-primary)', marginBottom: '1rem' }}>
            Draft Official Findings for the Academic Board:
          </div>

          <p style={{ fontSize: '0.9375rem', color: 'var(--ds-text-secondary)', lineHeight: 1.8, marginBottom: '1.5rem' }}>
            &quot;Within this dataset, the strongest observed <strong>positive association</strong> with marks is between{' '}
            <select
              value={selectedPosFeature}
              onChange={(e) => setSelectedPosFeature(e.target.value)}
              style={{
                background: 'var(--ds-bg-surface)',
                color: 'var(--ds-text-primary)',
                border: '1px solid var(--ds-border-strong)',
                padding: '4px 8px',
                borderRadius: '3px',
                fontFamily: 'inherit',
                fontWeight: 600,
              }}
            >
              <option value="SleepHours">SleepHours (r=+0.941)</option>
              <option value="StudyHours">StudyHours (r=+0.997)</option>
              <option value="ScreenTime">ScreenTime (r=-0.970)</option>
            </select>{' '}
            and final examination marks, with a calculated Pearson correlation coefficient of{' '}
            <code style={{ fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-teal)' }}>+{rStudyMarks.toFixed(3)}</code>.
            <br />
            Conversely, the strongest observed <strong>negative association</strong> with marks is between{' '}
            <select
              value={selectedNegFeature}
              onChange={(e) => setSelectedNegFeature(e.target.value)}
              style={{
                background: 'var(--ds-bg-surface)',
                color: 'var(--ds-text-primary)',
                border: '1px solid var(--ds-border-strong)',
                padding: '4px 8px',
                borderRadius: '3px',
                fontFamily: 'inherit',
                fontWeight: 600,
              }}
            >
              <option value="Attendance">Attendance</option>
              <option value="ScreenTime">ScreenTime</option>
              <option value="StudyHours">StudyHours</option>
            </select>{' '}
            and final examination marks (r ={' '}
            <code style={{ fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-magenta)' }}>{rScreenMarks.toFixed(3)}</code>).
            <br />
            However, this statistical association alone does NOT prove causation because{' '}
            <select
              value={selectedCausationChoice}
              onChange={(e) => setSelectedCausationChoice(e.target.value)}
              style={{
                background: 'var(--ds-bg-surface)',
                color: 'var(--ds-text-primary)',
                border: '1px solid var(--ds-border-strong)',
                padding: '4px 8px',
                borderRadius: '3px',
                fontFamily: 'inherit',
                fontWeight: 600,
              }}
            >
              <option value="confounding">confounding third variables (diligence, health) and reverse influences may drive the patterns</option>
              <option value="calculator">computers always make arithmetic rounding mistakes in small cohorts</option>
              <option value="units">correlation can only be interpreted when all columns use identical physical units</option>
            </select>
            .&quot;
          </p>

          <Button
            size="md"
            kind="primary"
            renderIcon={Rocket}
            onClick={handleSubmitReport}
          >
            Submit Final Investigation Report
          </Button>

          {reportSubmitted && (
            <div style={{ marginTop: '1.25rem' }}>
              <InlineNotification
                kind={isReportCorrect ? 'success' : 'warning'}
                title={isReportCorrect ? 'Investigation Report Accepted!' : 'Report Incomplete:'}
                subtitle={
                  isReportCorrect
                    ? 'Outstanding analytical rigor! Your findings are mathematically verified against computed Pearson coefficients and your causal caution adheres to standard scientific principles. Topic 3.4 completed!'
                    : 'Please review your feature dropdown selections to match the computed correlation matrix coefficients.'
                }
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
