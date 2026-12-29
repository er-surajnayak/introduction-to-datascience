'use client';

import React from 'react';
import Link from 'next/link';
import { Breadcrumb, BreadcrumbItem, Tag } from '@carbon/react';
import { QuizArena } from '@/components/quiz-arena/QuizArena';
import { allArenaQuestions } from '@/data/quizArena';

export default function QuizArenaPage() {
  return (
    <div style={{ padding: '3rem 0 6rem 0', background: 'var(--cds-background)', minHeight: '85vh' }}>
      <div className="ds-container">
        <div style={{ marginBottom: '2rem' }}>
          <Breadcrumb noTrailingSlash aria-label="Breadcrumb navigation">
            <BreadcrumbItem>
              <Link href="/">Dashboard</Link>
            </BreadcrumbItem>
            <BreadcrumbItem isCurrentPage>Quiz Arena</BreadcrumbItem>
          </Breadcrumb>
        </div>

        <div
          className="ds-glass-panel"
          style={{
            padding: '2.5rem 2rem',
            borderRadius: '4px',
            border: '1px solid var(--ds-border-strong)',
            marginBottom: '2rem',
            background: 'var(--ds-bg-surface)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', flexWrap: 'wrap' }}>
            <Tag type="purple" size="md">Assessment</Tag>
            <Tag type="cyan" size="md">{allArenaQuestions.length} questions · Units 1-5</Tag>
          </div>
          <h1
            style={{
              fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
              fontWeight: 600,
              color: 'var(--ds-text-primary)',
              margin: '0 0 0.75rem 0',
              lineHeight: 1.2,
            }}
          >
            Quiz Arena
          </h1>
          <p style={{ fontSize: '1rem', color: 'var(--ds-text-secondary)', lineHeight: 1.6, margin: 0, maxWidth: '720px' }}>
            Practice MCQs drawn from every lesson in the course, with instant feedback and
            explanations. Drill one unit, sprint across all five, or race the clock.
          </p>
        </div>

        <QuizArena />
      </div>
    </div>
  );
}
