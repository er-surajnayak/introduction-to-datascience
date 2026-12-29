'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Tag, Button, ProgressBar } from '@carbon/react';
import {
  Events,
  Timer,
  Shuffle,
  Book,
  CheckmarkFilled,
  Misuse,
  ArrowRight,
  Renew,
  Trophy,
  Fire,
} from '@carbon/icons-react';
import {
  allArenaQuestions,
  arenaModules,
  questionsForModule,
  prepareQuiz,
  PreparedQuestion,
} from '@/data/quizArena';

type Mode = 'module' | 'mixed' | 'timed';
type Phase = 'setup' | 'playing' | 'results';

const STORAGE_KEY = 'di_notes_quiz_arena_v1';
const TIMED_SECONDS = 5 * 60;

interface BestStats {
  bestScorePct: number;
  bestStreak: number;
  plays: number;
}

interface AnswerRecord {
  question: PreparedQuestion;
  selectedIndex: number | null; // display index; null = unanswered (timeout)
  correct: boolean;
}

function loadBest(): BestStats {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return { bestScorePct: 0, bestStreak: 0, plays: 0, ...JSON.parse(raw) };
  } catch {
    /* ignore */
  }
  return { bestScorePct: 0, bestStreak: 0, plays: 0 };
}

const panel: React.CSSProperties = {
  background: 'var(--ds-bg-surface)',
  border: '1px solid var(--ds-border-strong)',
  borderRadius: '4px',
  padding: '1.5rem',
};

export function QuizArena() {
  const [phase, setPhase] = useState<Phase>('setup');
  const [mode, setMode] = useState<Mode>('module');
  const [selectedModule, setSelectedModule] = useState<string>('module-1');
  const [moduleCount, setModuleCount] = useState<10 | 20>(10);

  const [questions, setQuestions] = useState<PreparedQuestion[]>([]);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answers, setAnswers] = useState<AnswerRecord[]>([]);
  const [streak, setStreak] = useState(0);
  const [runBestStreak, setRunBestStreak] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState<number | null>(null);
  const [best, setBest] = useState<BestStats>({ bestScorePct: 0, bestStreak: 0, plays: 0 });
  const [runLabel, setRunLabel] = useState('');
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    setBest(loadBest());
  }, []);

  const score = answers.filter((a) => a.correct).length;
  const totalPool = allArenaQuestions.length;

  const finishRun = useCallback(
    (finalAnswers: AnswerRecord[], finalBestStreak: number) => {
      if (timerRef.current) clearInterval(timerRef.current);
      setSecondsLeft(null);
      setPhase('results');
      const pct = finalAnswers.length
        ? Math.round((finalAnswers.filter((a) => a.correct).length / finalAnswers.length) * 100)
        : 0;
      setBest((prev) => {
        const next: BestStats = {
          bestScorePct: Math.max(prev.bestScorePct, pct),
          bestStreak: Math.max(prev.bestStreak, finalBestStreak),
          plays: prev.plays + 1,
        };
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        } catch {
          /* ignore */
        }
        return next;
      });
    },
    []
  );

  const startRun = useCallback(
    (pool: typeof allArenaQuestions, count: number, label: string, timed: boolean) => {
      const prepared = prepareQuiz(pool, count);
      setQuestions(prepared);
      setCurrent(0);
      setSelected(null);
      setAnswers([]);
      setStreak(0);
      setRunBestStreak(0);
      setRunLabel(label);
      setPhase('playing');
      if (timerRef.current) clearInterval(timerRef.current);
      if (timed) {
        setSecondsLeft(TIMED_SECONDS);
        timerRef.current = setInterval(() => {
          setSecondsLeft((s) => {
            if (s === null) return null;
            if (s <= 1) {
              if (timerRef.current) clearInterval(timerRef.current);
              return 0;
            }
            return s - 1;
          });
        }, 1000);
      } else {
        setSecondsLeft(null);
      }
    },
    []
  );

  // Auto-submit when the timed clock runs out.
  useEffect(() => {
    if (phase === 'playing' && secondsLeft === 0) {
      const answeredUids = new Set(answers.map((a) => a.question.uid));
      const rest: AnswerRecord[] = questions
        .filter((q) => !answeredUids.has(q.uid))
        .map((q) => ({ question: q, selectedIndex: null, correct: false }));
      finishRun([...answers, ...rest], runBestStreak);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft, phase]);

  useEffect(() => () => {
    if (timerRef.current) clearInterval(timerRef.current);
  }, []);

  const handleStart = () => {
    if (mode === 'module') {
      const mod = arenaModules.find((m) => m.moduleId === selectedModule);
      startRun(
        questionsForModule(selectedModule),
        moduleCount,
        `Unit ${mod?.moduleNumber} — ${mod?.title} · ${moduleCount} questions`,
        false
      );
    } else if (mode === 'mixed') {
      startRun(allArenaQuestions, 20, 'Mixed Sprint · 20 questions · all units', false);
    } else {
      startRun(allArenaQuestions, 10, 'Timed Challenge · 10 questions · 5:00', true);
    }
  };

  const currentQ = questions[current];

  const handleSelect = (idx: number) => {
    if (selected !== null || !currentQ) return;
    setSelected(idx);
    const correct = idx === currentQ.correctDisplayIndex;
    const nextStreak = correct ? streak + 1 : 0;
    setStreak(nextStreak);
    setRunBestStreak((b) => Math.max(b, nextStreak));
    setAnswers((prev) => [...prev, { question: currentQ, selectedIndex: idx, correct }]);
  };

  const handleNext = () => {
    if (current + 1 >= questions.length) {
      finishRun(answers, runBestStreak);
    } else {
      setCurrent(current + 1);
      setSelected(null);
    }
  };

  const wrongAnswers = answers.filter((a) => !a.correct);

  const topicBreakdown = useMemo(() => {
    const map = new Map<string, { label: string; correct: number; total: number }>();
    for (const a of answers) {
      const key = `${a.question.topicNumber} ${a.question.topicTitle}`;
      const entry = map.get(key) || { label: key, correct: 0, total: 0 };
      entry.total += 1;
      if (a.correct) entry.correct += 1;
      map.set(key, entry);
    }
    return Array.from(map.values()).sort((a, b) => a.label.localeCompare(b.label));
  }, [answers]);

  const mmss =
    secondsLeft !== null
      ? `${Math.floor(secondsLeft / 60)}:${String(secondsLeft % 60).padStart(2, '0')}`
      : null;

  /* ------------------------------ SETUP ------------------------------ */
  if (phase === 'setup') {
    const modeCards: { id: Mode; title: string; desc: string; icon: React.ReactNode }[] = [
      {
        id: 'module',
        title: 'By Module',
        desc: 'Pick a unit and drill 10 or 20 questions from its topics.',
        icon: <Book size={24} />,
      },
      {
        id: 'mixed',
        title: 'Mixed Sprint',
        desc: `20 questions shuffled across all 5 units (${totalPool} in the pool).`,
        icon: <Shuffle size={24} />,
      },
      {
        id: 'timed',
        title: 'Timed Challenge',
        desc: '10 questions, 5-minute countdown, auto-submit at zero.',
        icon: <Timer size={24} />,
      },
    ];

    return (
      <div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
            gap: '1rem',
            marginBottom: '1.5rem',
          }}
        >
          {modeCards.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => setMode(card.id)}
              aria-pressed={mode === card.id}
              className="ds-glass-panel"
              style={{
                ...panel,
                textAlign: 'left',
                cursor: 'pointer',
                color: 'var(--ds-text-primary)',
                border:
                  mode === card.id
                    ? '2px solid var(--ds-cyan)'
                    : '1px solid var(--ds-border-strong)',
                fontFamily: 'inherit',
              }}
            >
              <div style={{ color: 'var(--ds-cyan)', marginBottom: '0.75rem' }}>{card.icon}</div>
              <div style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '0.375rem' }}>
                {card.title}
              </div>
              <div style={{ fontSize: '0.875rem', color: 'var(--ds-text-secondary)', lineHeight: 1.5 }}>
                {card.desc}
              </div>
            </button>
          ))}
        </div>

        {mode === 'module' && (
          <div className="ds-glass-panel" style={{ ...panel, marginBottom: '1.5rem' }}>
            <div
              style={{
                fontFamily: 'var(--ds-font-mono)',
                fontSize: '0.75rem',
                color: 'var(--ds-cyan)',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                marginBottom: '1rem',
              }}
            >
              Choose a unit
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {arenaModules.map((m) => (
                <button
                  key={m.moduleId}
                  type="button"
                  onClick={() => setSelectedModule(m.moduleId)}
                  aria-pressed={selectedModule === m.moduleId}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.75rem',
                    flexWrap: 'wrap',
                    padding: '0.75rem 1rem',
                    background:
                      selectedModule === m.moduleId
                        ? 'var(--ds-bg-surface-elevated)'
                        : 'transparent',
                    border:
                      selectedModule === m.moduleId
                        ? '1px solid var(--ds-cyan)'
                        : '1px solid var(--ds-border-subtle)',
                    borderRadius: '4px',
                    color: 'var(--ds-text-primary)',
                    cursor: 'pointer',
                    textAlign: 'left',
                    fontFamily: 'inherit',
                    fontSize: '0.9375rem',
                    width: '100%',
                    boxSizing: 'border-box',
                  }}
                >
                  <span>
                    <span style={{ fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-cyan)', marginRight: '0.5rem' }}>
                      UNIT {m.moduleNumber}
                    </span>
                    {m.title}
                  </span>
                  <Tag type="cool-gray" size="sm">
                    {m.questionCount} questions · {m.topicCount} topics
                  </Tag>
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem', flexWrap: 'wrap' }}>
              {([10, 20] as const).map((n) => (
                <Button
                  key={n}
                  kind={moduleCount === n ? 'primary' : 'tertiary'}
                  size="md"
                  onClick={() => setModuleCount(n)}
                >
                  {n} questions
                </Button>
              ))}
            </div>
          </div>
        )}

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            flexWrap: 'wrap',
          }}
        >
          <Button kind="primary" size="lg" renderIcon={Events} onClick={handleStart}>
            Start Quiz
          </Button>
          {best.plays > 0 && (
            <span
              style={{
                display: 'inline-flex',
                gap: '1rem',
                flexWrap: 'wrap',
                fontSize: '0.875rem',
                color: 'var(--ds-text-secondary)',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <Trophy size={16} style={{ color: 'var(--ds-amber)' }} /> Best {best.bestScorePct}%
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <Fire size={16} style={{ color: 'var(--ds-cyan)' }} /> Best streak {best.bestStreak}
              </span>
              <span>{best.plays} {best.plays === 1 ? 'run' : 'runs'} played</span>
            </span>
          )}
        </div>
      </div>
    );
  }

  /* ----------------------------- RESULTS ----------------------------- */
  if (phase === 'results') {
    const total = answers.length;
    const pct = total ? Math.round((score / total) * 100) : 0;
    return (
      <div>
        <div className="ds-glass-panel" style={{ ...panel, textAlign: 'center', marginBottom: '1.5rem' }}>
          <Tag type="purple" size="md" style={{ marginBottom: '1rem' }}>
            {runLabel}
          </Tag>
          <div style={{ fontSize: '3rem', fontWeight: 700, color: 'var(--ds-text-primary)', lineHeight: 1.1 }}>
            {score}/{total}
          </div>
          <div style={{ fontSize: '1.125rem', color: 'var(--ds-cyan)', fontWeight: 600, margin: '0.25rem 0 1rem' }}>
            {pct}% {pct >= 80 ? '— Arena champion form' : pct >= 50 ? '— solid, keep drilling' : '— review the topics below and retry'}
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '1.5rem',
              flexWrap: 'wrap',
              fontSize: '0.875rem',
              color: 'var(--ds-text-secondary)',
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
              <Fire size={16} style={{ color: 'var(--ds-cyan)' }} /> Best streak this run: {runBestStreak}
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
              <Trophy size={16} style={{ color: 'var(--ds-amber)' }} /> All-time best: {best.bestScorePct}% · streak {best.bestStreak}
            </span>
          </div>
        </div>

        <div className="ds-glass-panel" style={{ ...panel, marginBottom: '1.5rem' }}>
          <div
            style={{
              fontFamily: 'var(--ds-font-mono)',
              fontSize: '0.75rem',
              color: 'var(--ds-cyan)',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              marginBottom: '1rem',
            }}
          >
            Per-topic breakdown
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
            {topicBreakdown.map((t) => (
              <div
                key={t.label}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  flexWrap: 'wrap',
                }}
              >
                <span style={{ flex: '1 1 200px', minWidth: 0, fontSize: '0.875rem', color: 'var(--ds-text-primary)' }}>
                  {t.label}
                </span>
                <span style={{ flex: '0 1 160px', minWidth: '100px' }}>
                  <ProgressBar
                    value={(t.correct / t.total) * 100}
                    max={100}
                    size="small"
                    hideLabel
                    label={t.label}
                    status={t.correct === t.total ? 'finished' : 'active'}
                  />
                </span>
                <span style={{ fontFamily: 'var(--ds-font-mono)', fontSize: '0.8125rem', color: 'var(--ds-text-secondary)' }}>
                  {t.correct}/{t.total}
                </span>
              </div>
            ))}
          </div>
        </div>

        {wrongAnswers.length > 0 && (
          <div className="ds-glass-panel" style={{ ...panel, marginBottom: '1.5rem' }}>
            <div
              style={{
                fontFamily: 'var(--ds-font-mono)',
                fontSize: '0.75rem',
                color: 'var(--ds-cyan)',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                marginBottom: '1rem',
              }}
            >
              Review your misses ({wrongAnswers.length})
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {wrongAnswers.map((a) => (
                <div key={a.question.uid}>
                  <div style={{ fontSize: '0.75rem', fontFamily: 'var(--ds-font-mono)', color: 'var(--ds-text-muted)', marginBottom: '0.25rem' }}>
                    {a.question.topicNumber} · {a.question.topicTitle}
                  </div>
                  <div style={{ fontWeight: 600, color: 'var(--ds-text-primary)', marginBottom: '0.375rem', lineHeight: 1.5 }}>
                    {a.question.question}
                  </div>
                  <div style={{ fontSize: '0.875rem', color: 'var(--ds-text-secondary)', lineHeight: 1.6 }}>
                    {a.selectedIndex === null ? (
                      <>Not answered (time). </>
                    ) : (
                      <>You chose: <strong>{a.question.displayOptions[a.selectedIndex]}</strong>. </>
                    )}
                    Correct: <strong style={{ color: 'var(--ds-cyan)' }}>
                      {a.question.displayOptions[a.question.correctDisplayIndex]}
                    </strong>
                    . {a.question.explanation}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          {wrongAnswers.length > 0 && (
            <Button
              kind="primary"
              size="lg"
              renderIcon={Renew}
              onClick={() =>
                startRun(
                  wrongAnswers.map((a) => a.question),
                  wrongAnswers.length,
                  `Retry misses · ${wrongAnswers.length} questions`,
                  false
                )
              }
            >
              Retry wrong only ({wrongAnswers.length})
            </Button>
          )}
          <Button kind={wrongAnswers.length > 0 ? 'tertiary' : 'primary'} size="lg" renderIcon={Events} onClick={handleStart}>
            Play again
          </Button>
          <Button kind="ghost" size="lg" onClick={() => setPhase('setup')}>
            Change mode
          </Button>
        </div>
      </div>
    );
  }

  /* ----------------------------- PLAYING ----------------------------- */
  if (!currentQ) return null;
  const answered = selected !== null;
  const wasCorrect = answered && selected === currentQ.correctDisplayIndex;

  return (
    <div>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem',
          flexWrap: 'wrap',
          marginBottom: '0.75rem',
          fontSize: '0.875rem',
          color: 'var(--ds-text-secondary)',
        }}
      >
        <span style={{ fontFamily: 'var(--ds-font-mono)' }}>
          Q{current + 1}/{questions.length} · {runLabel}
        </span>
        <span style={{ display: 'inline-flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
          {mmss && (
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                fontFamily: 'var(--ds-font-mono)',
                fontWeight: 700,
                color: secondsLeft !== null && secondsLeft <= 30 ? '#fa4d56' : 'var(--ds-cyan)',
              }}
            >
              <Timer size={16} /> {mmss}
            </span>
          )}
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
            <Fire size={16} style={{ color: streak > 0 ? 'var(--ds-cyan)' : 'var(--ds-text-muted)' }} />
            Streak {streak}
          </span>
          <span>
            Score <strong style={{ color: 'var(--ds-text-primary)' }}>{score}</strong>
          </span>
        </span>
      </div>

      <ProgressBar
        value={((current + (answered ? 1 : 0)) / questions.length) * 100}
        max={100}
        size="small"
        hideLabel
        label="Quiz progress"
        status="active"
      />

      <div className="ds-glass-panel" style={{ ...panel, marginTop: '1rem' }}>
        <Tag type="cool-gray" size="sm" style={{ marginBottom: '0.75rem' }}>
          Unit {currentQ.moduleNumber} · {currentQ.topicNumber} {currentQ.topicTitle}
        </Tag>
        <h2
          style={{
            fontSize: 'clamp(1.125rem, 2.5vw, 1.375rem)',
            fontWeight: 600,
            color: 'var(--ds-text-primary)',
            lineHeight: 1.45,
            margin: '0 0 1.25rem 0',
            overflowWrap: 'break-word',
          }}
        >
          {currentQ.question}
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
          {currentQ.displayOptions.map((option, idx) => {
            const isCorrect = idx === currentQ.correctDisplayIndex;
            const isChosen = idx === selected;
            let border = '1px solid var(--ds-border-subtle)';
            let background = 'transparent';
            if (answered && isCorrect) {
              border = '1px solid var(--ds-cyan)';
              background = 'var(--ds-bg-surface-elevated)';
            } else if (answered && isChosen && !isCorrect) {
              border = '1px solid #fa4d56';
              background = 'var(--ds-bg-surface-elevated)';
            }
            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleSelect(idx)}
                disabled={answered}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.75rem',
                  width: '100%',
                  boxSizing: 'border-box',
                  padding: '0.875rem 1rem',
                  background,
                  border,
                  borderRadius: '4px',
                  color: 'var(--ds-text-primary)',
                  cursor: answered ? 'default' : 'pointer',
                  textAlign: 'left',
                  fontFamily: 'inherit',
                  fontSize: '0.9375rem',
                  lineHeight: 1.5,
                  overflowWrap: 'break-word',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--ds-font-mono)',
                    fontWeight: 700,
                    color: 'var(--ds-cyan)',
                    flexShrink: 0,
                  }}
                >
                  {String.fromCharCode(65 + idx)}
                </span>
                <span style={{ flex: 1, minWidth: 0 }}>{option}</span>
                {answered && isCorrect && (
                  <CheckmarkFilled size={20} style={{ color: 'var(--ds-cyan)', flexShrink: 0 }} />
                )}
                {answered && isChosen && !isCorrect && (
                  <Misuse size={20} style={{ color: '#fa4d56', flexShrink: 0 }} />
                )}
              </button>
            );
          })}
        </div>

        {answered && (
          <div
            style={{
              marginTop: '1.25rem',
              padding: '1rem',
              background: 'var(--ds-bg-surface-elevated)',
              border: `1px solid ${wasCorrect ? 'var(--ds-cyan)' : '#fa4d56'}`,
              borderRadius: '4px',
            }}
            role="status"
          >
            <div style={{ fontWeight: 700, color: wasCorrect ? 'var(--ds-cyan)' : '#fa4d56', marginBottom: '0.375rem' }}>
              {wasCorrect ? 'Correct!' : 'Not quite.'}
            </div>
            <p style={{ margin: 0, fontSize: '0.9375rem', color: 'var(--ds-text-secondary)', lineHeight: 1.6 }}>
              {currentQ.explanation}
            </p>
          </div>
        )}

        <div style={{ marginTop: '1.25rem', display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          {answered ? (
            <Button kind="primary" size="lg" renderIcon={ArrowRight} onClick={handleNext}>
              {current + 1 >= questions.length ? 'See results' : 'Next question'}
            </Button>
          ) : (
            <Button kind="ghost" size="lg" onClick={() => setPhase('setup')}>
              Quit run
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
