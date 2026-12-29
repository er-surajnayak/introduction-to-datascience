'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Button, ProgressBar, Tag } from '@carbon/react';
import {
  ArrowLeft,
  ArrowRight,
  CheckmarkFilled,
  Copy,
  Download,
  View,
  ViewOff,
  Time,
  TableSplit,
} from '@carbon/icons-react';
import { AnimatePresence, motion } from 'framer-motion';
import { RealWorldTask, realWorldTasks } from '@/data/realWorldTasks/tasks';

const STORAGE_KEY = 'di_notes_real_world_tasks_v1';

const DIFF_TAG: Record<RealWorldTask['difficulty'], 'teal' | 'purple' | 'magenta'> = {
  Beginner: 'teal',
  Intermediate: 'purple',
  Advanced: 'magenta',
};

export function RealWorldTasksView() {
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const [moduleFilter, setModuleFilter] = useState<'all' | number>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'todo' | 'done'>('all');
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);
  const [showSolution, setShowSolution] = useState(false);
  const [checkedSteps, setCheckedSteps] = useState<Record<string, boolean>>({});
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setCompletedIds(parsed);
      }
    } catch {
      // Ignore storage access errors in restricted browsers
    }
  }, []);

  const toggleComplete = (id: string) => {
    setCompletedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore quota errors
      }
      return next;
    });
  };

  const handleCopy = (text: string, key: string) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1600);
  };

  const handleDownloadCsv = (task: RealWorldTask) => {
    const blob = new Blob([task.datasetCsv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = task.datasetFilename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const filteredTasks = useMemo(() => {
    return realWorldTasks.filter((t) => {
      if (moduleFilter !== 'all' && t.moduleNumber !== moduleFilter) return false;
      const done = completedIds.includes(t.id);
      if (statusFilter === 'todo' && done) return false;
      if (statusFilter === 'done' && !done) return false;
      return true;
    });
  }, [moduleFilter, statusFilter, completedIds]);

  const activeTask = useMemo(
    () => realWorldTasks.find((t) => t.id === selectedTaskId) ?? null,
    [selectedTaskId]
  );

  const openTask = (id: string) => {
    setSelectedTaskId(id);
    setShowSolution(false);
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const doneCount = realWorldTasks.filter((t) => completedIds.includes(t.id)).length;
  const totalCount = realWorldTasks.length;
  const progressPct = Math.round((doneCount / totalCount) * 100);

  if (activeTask) {
    const idx = realWorldTasks.findIndex((t) => t.id === activeTask.id);
    const prevTask = idx > 0 ? realWorldTasks[idx - 1] : null;
    const nextTask = idx < realWorldTasks.length - 1 ? realWorldTasks[idx + 1] : null;
    const isDone = completedIds.includes(activeTask.id);

    return (
      <motion.div
        key={activeTask.id}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: '1.25rem' }}>
          <Button kind="ghost" size="sm" renderIcon={ArrowLeft} onClick={() => setSelectedTaskId(null)}>
            All Real-World Tasks
          </Button>
          <Button
            size="sm"
            kind={isDone ? 'secondary' : 'primary'}
            renderIcon={CheckmarkFilled}
            onClick={() => toggleComplete(activeTask.id)}
          >
            {isDone ? 'Completed (Undo)' : 'Mark Complete'}
          </Button>
        </div>

        {/* Task Header Card */}
        <div
          className="ds-glass-panel"
          style={{
            padding: '1.5rem',
            borderRadius: '6px',
            border: `1px solid ${isDone ? 'var(--ds-emerald)' : 'var(--ds-border-strong)'}`,
            background: 'var(--ds-bg-surface)',
            marginBottom: '1.25rem',
          }}
        >
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center', marginBottom: 10 }}>
            <Tag type="cyan" size="sm">Task {activeTask.taskNumber} · M{activeTask.moduleNumber}</Tag>
            <Tag type="cool-gray" size="sm">{activeTask.domain}</Tag>
            <Tag type={DIFF_TAG[activeTask.difficulty]} size="sm">{activeTask.difficulty}</Tag>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: '0.78rem', color: 'var(--ds-text-muted)' }}>
              <Time size={14} /> ~{activeTask.estimatedMinutes} min
            </span>
          </div>

          <h2 style={{ fontSize: 'clamp(1.35rem, 3vw, 1.85rem)', fontWeight: 700, color: 'var(--ds-text-primary)', margin: '0 0 6px' }}>
            {activeTask.title}
          </h2>
          <p style={{ color: 'var(--ds-cyan)', fontSize: '0.95rem', margin: '0 0 1rem' }}>{activeTask.subtitle}</p>
          <p style={{ color: 'var(--ds-text-secondary)', fontSize: '0.92rem', lineHeight: 1.6, margin: 0 }}>
            <strong style={{ color: 'var(--ds-text-primary)' }}>Scenario:</strong> {activeTask.scenario}
          </p>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: '0.85rem' }}>
            {activeTask.topicTags.map((tag) => (
              <span
                key={tag}
                style={{
                  fontSize: '0.68rem',
                  fontFamily: 'var(--ds-font-mono)',
                  color: 'var(--ds-text-muted)',
                  border: '1px solid var(--ds-border-subtle)',
                  padding: '2px 6px',
                  borderRadius: '3px',
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Dataset Panel (Copyable & Downloadable) */}
        <div
          className="ds-glass-panel"
          style={{
            padding: '1.25rem',
            borderRadius: '6px',
            border: '1px solid var(--ds-border-subtle)',
            background: 'var(--ds-bg-surface)',
            marginBottom: '1.25rem',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <TableSplit size={18} style={{ color: 'var(--ds-cyan)' }} />
              <span style={{ fontWeight: 600, fontSize: '0.92rem', color: 'var(--ds-text-primary)' }}>
                Inline Dataset: <code style={{ fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-cyan)' }}>{activeTask.datasetFilename}</code>
              </span>
              <Tag type="teal" size="sm">{activeTask.datasetRows} rows × {activeTask.datasetColumns.length} cols</Tag>
            </div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              <Button size="sm" kind="tertiary" renderIcon={Copy} onClick={() => handleCopy(activeTask.datasetCsv, 'csv')}>
                {copiedKey === 'csv' ? 'Copied!' : 'Copy CSV'}
              </Button>
              <Button size="sm" kind="secondary" renderIcon={Download} onClick={() => handleDownloadCsv(activeTask)}>
                Download .csv
              </Button>
            </div>
          </div>
          <pre
            style={{
              margin: 0,
              padding: '0.85rem 1rem',
              borderRadius: '4px',
              background: 'var(--ds-bg-core)',
              border: '1px solid var(--ds-border-subtle)',
              fontFamily: 'var(--ds-font-mono)',
              fontSize: '0.78rem',
              lineHeight: 1.5,
              color: 'var(--ds-text-secondary)',
              overflowX: 'auto',
              maxWidth: '100%',
            }}
          >
            {activeTask.datasetCsv}
          </pre>
        </div>

        {/* Guided Steps Checklist */}
        <div
          className="ds-glass-panel"
          style={{
            padding: '1.25rem',
            borderRadius: '6px',
            border: '1px solid var(--ds-border-subtle)',
            background: 'var(--ds-bg-surface)',
            marginBottom: '1.25rem',
          }}
        >
          <h3 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--ds-text-primary)', margin: '0 0 0.75rem' }}>
            Guided Steps
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {activeTask.guidedSteps.map((step, sIdx) => {
              const stepKey = `${activeTask.id}-${sIdx}`;
              const checked = !!checkedSteps[stepKey];
              return (
                <button
                  key={stepKey}
                  onClick={() => setCheckedSteps((prev) => ({ ...prev, [stepKey]: !prev[stepKey] }))}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 10,
                    textAlign: 'left',
                    padding: '0.65rem 0.85rem',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    background: 'var(--ds-bg-core)',
                    border: `1px solid ${checked ? 'var(--ds-emerald)' : 'var(--ds-border-subtle)'}`,
                    color: checked ? 'var(--ds-text-primary)' : 'var(--ds-text-secondary)',
                    fontSize: '0.86rem',
                    lineHeight: 1.45,
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--ds-font-mono)',
                      fontWeight: 700,
                      color: checked ? 'var(--ds-emerald)' : 'var(--ds-cyan)',
                      flexShrink: 0,
                    }}
                  >
                    {checked ? '✓' : `${sIdx + 1}.`}
                  </span>
                  <span style={{ textDecoration: checked ? 'line-through' : 'none', opacity: checked ? 0.8 : 1 }}>
                    {step}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Starter Code */}
        <div
          className="ds-glass-panel"
          style={{
            padding: '1.25rem',
            borderRadius: '6px',
            border: '1px solid var(--ds-border-subtle)',
            background: 'var(--ds-bg-surface)',
            marginBottom: '1.25rem',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--ds-text-primary)', margin: 0 }}>
              Starter Python Code
            </h3>
            <Button size="sm" kind="tertiary" renderIcon={Copy} onClick={() => handleCopy(activeTask.starterCode, 'starter')}>
              {copiedKey === 'starter' ? 'Copied!' : 'Copy Starter'}
            </Button>
          </div>
          <pre
            style={{
              margin: 0,
              padding: '0.9rem 1rem',
              borderRadius: '4px',
              background: 'var(--ds-bg-core)',
              border: '1px solid var(--ds-border-subtle)',
              fontFamily: 'var(--ds-font-mono)',
              fontSize: '0.8rem',
              lineHeight: 1.55,
              color: 'var(--ds-text-primary)',
              overflowX: 'auto',
              maxWidth: '100%',
            }}
          >
            {activeTask.starterCode}
          </pre>
        </div>

        {/* Teaching Checkpoints */}
        <div
          className="ds-glass-panel"
          style={{
            padding: '1.25rem',
            borderRadius: '6px',
            border: '1px solid var(--ds-border-subtle)',
            background: 'var(--ds-bg-surface)',
            marginBottom: '1.25rem',
          }}
        >
          <h3 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--ds-text-primary)', margin: '0 0 0.75rem' }}>
            Checkpoints — What the Output Means
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: '0.85rem' }}>
            {activeTask.checkpoints.map((cp) => (
              <div
                key={cp.label}
                style={{
                  padding: '0.85rem 1rem',
                  borderRadius: '4px',
                  background: 'var(--ds-bg-core)',
                  borderLeft: '3px solid var(--ds-teal)',
                }}
              >
                <div style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--ds-teal)', marginBottom: 2 }}>{cp.label}</div>
                <div style={{ fontSize: '0.84rem', fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-text-primary)', marginBottom: 6 }}>
                  {cp.expectedValue}
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--ds-text-secondary)', lineHeight: 1.45 }}>
                  {cp.meaning}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Hidden-Until-Clicked Solution Reveal */}
        <div
          className="ds-glass-panel"
          style={{
            padding: '1.25rem',
            borderRadius: '6px',
            border: '1px solid var(--ds-border-strong)',
            background: 'var(--ds-bg-surface)',
            marginBottom: '1.5rem',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
            <div>
              <h3 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--ds-text-primary)', margin: 0 }}>
                Verified Reference Solution &amp; Output
              </h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--ds-text-muted)', margin: '2px 0 0' }}>
                Try the starter code yourself first, then reveal to compare your numbers.
              </p>
            </div>
            <Button
              size="sm"
              kind={showSolution ? 'secondary' : 'primary'}
              renderIcon={showSolution ? ViewOff : View}
              onClick={() => setShowSolution((s) => !s)}
            >
              {showSolution ? 'Hide Solution' : 'Reveal Solution'}
            </Button>
          </div>

          <AnimatePresence initial={false}>
            {showSolution && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25 }}
                style={{ overflow: 'hidden' }}
              >
                <div style={{ marginTop: '1rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 6 }}>
                    <Button size="sm" kind="ghost" renderIcon={Copy} onClick={() => handleCopy(activeTask.solutionCode, 'sol')}>
                      {copiedKey === 'sol' ? 'Copied!' : 'Copy Solution'}
                    </Button>
                  </div>
                  <pre
                    style={{
                      margin: '0 0 0.85rem',
                      padding: '0.9rem 1rem',
                      borderRadius: '4px',
                      background: 'var(--ds-bg-core)',
                      border: '1px solid var(--ds-border-subtle)',
                      fontFamily: 'var(--ds-font-mono)',
                      fontSize: '0.79rem',
                      lineHeight: 1.5,
                      color: 'var(--ds-text-primary)',
                      overflowX: 'auto',
                      maxWidth: '100%',
                    }}
                  >
                    {activeTask.solutionCode}
                  </pre>

                  <div style={{ fontSize: '0.74rem', fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-emerald)', textTransform: 'uppercase', marginBottom: 4 }}>
                    Verified Expected Output (Python 3.12)
                  </div>
                  <pre
                    style={{
                      margin: '0 0 0.85rem',
                      padding: '0.8rem 1rem',
                      borderRadius: '4px',
                      background: 'var(--ds-bg-core)',
                      borderLeft: '3px solid var(--ds-emerald)',
                      fontFamily: 'var(--ds-font-mono)',
                      fontSize: '0.8rem',
                      lineHeight: 1.5,
                      color: 'var(--ds-emerald)',
                      overflowX: 'auto',
                      maxWidth: '100%',
                    }}
                  >
                    {activeTask.expectedOutput}
                  </pre>

                  <div
                    style={{
                      padding: '0.7rem 0.9rem',
                      borderRadius: '4px',
                      background: 'var(--ds-bg-core)',
                      borderLeft: '3px solid var(--ds-cyan)',
                      fontSize: '0.84rem',
                      color: 'var(--ds-text-secondary)',
                    }}
                  >
                    <strong style={{ color: 'var(--ds-text-primary)' }}>Key Takeaway:</strong> {activeTask.keyTakeaway}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Prev / Next Task Nav */}
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
          {prevTask ? (
            <Button kind="secondary" size="sm" renderIcon={ArrowLeft} onClick={() => openTask(prevTask.id)}>
              Task {prevTask.taskNumber}: {prevTask.domain}
            </Button>
          ) : (
            <div />
          )}
          {nextTask && (
            <Button kind="primary" size="sm" renderIcon={ArrowRight} onClick={() => openTask(nextTask.id)}>
              Task {nextTask.taskNumber}: {nextTask.domain}
            </Button>
          )}
        </div>
      </motion.div>
    );
  }

  // ==================== TASK LIST VIEW ====================
  return (
    <div>
      {/* Progress & Filters Header */}
      <div
        className="ds-glass-panel"
        style={{
          padding: '1.25rem 1.5rem',
          borderRadius: '6px',
          border: '1px solid var(--ds-border-subtle)',
          background: 'var(--ds-bg-surface)',
          marginBottom: '1.5rem',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 10 }}>
          <span style={{ fontWeight: 600, fontSize: '0.95rem', color: 'var(--ds-text-primary)' }}>
            Your Progress
          </span>
          <Tag type={doneCount === totalCount ? 'green' : 'cyan'} size="md">
            {doneCount} / {totalCount} Complete ({progressPct}%)
          </Tag>
        </div>
        <ProgressBar value={doneCount} max={totalCount} size="small" hideLabel label="Real-World Tasks Progress" />

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: '1rem', alignItems: 'center' }}>
          {(['all', 1, 2, 3, 4, 5] as const).map((mod) => {
            const active = moduleFilter === mod;
            return (
              <button
                key={String(mod)}
                onClick={() => setModuleFilter(mod)}
                style={{
                  padding: '6px 12px',
                  borderRadius: 999,
                  fontSize: '0.78rem',
                  fontWeight: active ? 700 : 500,
                  cursor: 'pointer',
                  border: `1px solid ${active ? 'var(--ds-cyan)' : 'var(--ds-border-subtle)'}`,
                  background: active ? 'var(--ds-cyan-dim)' : 'var(--ds-bg-core)',
                  color: active ? 'var(--ds-cyan)' : 'var(--ds-text-secondary)',
                }}
              >
                {mod === 'all' ? 'All Modules (10)' : `M${mod} (2)`}
              </button>
            );
          })}

          <div style={{ display: 'flex', gap: 6, marginLeft: 'auto', flexWrap: 'wrap' }}>
            {(['all', 'todo', 'done'] as const).map((st) => {
              const active = statusFilter === st;
              return (
                <button
                  key={st}
                  onClick={() => setStatusFilter(st)}
                  style={{
                    padding: '5px 10px',
                    borderRadius: 4,
                    fontSize: '0.75rem',
                    fontWeight: active ? 600 : 400,
                    cursor: 'pointer',
                    border: `1px solid ${active ? 'var(--ds-teal)' : 'var(--ds-border-subtle)'}`,
                    background: active ? 'var(--ds-teal-dim)' : 'transparent',
                    color: active ? 'var(--ds-teal)' : 'var(--ds-text-muted)',
                    textTransform: 'capitalize',
                  }}
                >
                  {st}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Responsive Task Cards Grid */}
      {filteredTasks.length === 0 ? (
        <div
          className="ds-glass-panel"
          style={{ padding: '2.5rem', textAlign: 'center', color: 'var(--ds-text-muted)', borderRadius: '6px' }}
        >
          No tasks match the current filters. Try switching back to All.
        </div>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
            gap: '1rem',
          }}
        >
          {filteredTasks.map((task) => {
            const isDone = completedIds.includes(task.id);
            return (
              <motion.div
                key={task.id}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.15 }}
                onClick={() => openTask(task.id)}
                className="ds-glass-panel"
                style={{
                  padding: '1.35rem',
                  borderRadius: '6px',
                  border: `1px solid ${isDone ? 'var(--ds-emerald)' : 'var(--ds-border-subtle)'}`,
                  background: 'var(--ds-bg-surface)',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  height: '100%',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 6, marginBottom: '0.65rem' }}>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
                    <span
                      style={{
                        fontFamily: 'var(--ds-font-mono)',
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        color: 'var(--ds-cyan)',
                        background: 'var(--ds-cyan-dim)',
                        padding: '2px 6px',
                        borderRadius: '2px',
                      }}
                    >
                      M{task.moduleNumber} · T{task.taskNumber}
                    </span>
                    <Tag type="cool-gray" size="sm">{task.domain}</Tag>
                    <Tag type={DIFF_TAG[task.difficulty]} size="sm">{task.difficulty}</Tag>
                  </div>
                  {isDone && (
                    <Tag type="green" size="sm">
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                        <CheckmarkFilled size={12} /> Done
                      </span>
                    </Tag>
                  )}
                </div>

                <h3 style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--ds-text-primary)', margin: '0 0 0.45rem', lineHeight: 1.35 }}>
                  {task.title}
                </h3>
                <p style={{ fontSize: '0.84rem', color: 'var(--ds-text-secondary)', lineHeight: 1.5, margin: '0 0 0.9rem', flexGrow: 1 }}>
                  {task.subtitle}
                </p>

                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: '0.85rem' }}>
                  {task.topicTags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      style={{
                        fontSize: '0.68rem',
                        fontFamily: 'var(--ds-font-mono)',
                        color: 'var(--ds-text-muted)',
                        border: '1px solid var(--ds-border-subtle)',
                        padding: '2px 6px',
                        borderRadius: '3px',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    paddingTop: '0.7rem',
                    borderTop: '1px solid var(--ds-border-subtle)',
                    fontSize: '0.78rem',
                    color: 'var(--ds-cyan)',
                    fontWeight: 500,
                  }}
                >
                  <span style={{ color: 'var(--ds-text-muted)', fontFamily: 'var(--ds-font-mono)' }}>
                    {task.datasetRows} rows · ~{task.estimatedMinutes}m
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    {isDone ? 'Review Task' : 'Open Task'} <ArrowRight size={14} />
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
