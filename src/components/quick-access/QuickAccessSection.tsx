'use client';

import React from 'react';
import Link from 'next/link';
import { Tag, Button } from '@carbon/react';
import {
  DocumentTasks,
  Events,
  ChatBot,
  TaskTools,
  ArrowRight,
} from '@carbon/icons-react';
import { quickAccessItems } from '@/data/courseData';

const iconMap = {
  document: <DocumentTasks size={28} />,
  quiz: <Events size={28} />,
  chat: <ChatBot size={28} />,
  task: <TaskTools size={28} />,
};

export function QuickAccessSection() {

  return (
    <section
      id="quick-access"
      style={{
        padding: '5rem 0',
        background: 'var(--ds-bg-core)',
        borderBottom: '1px solid var(--ds-border-subtle)',
      }}
    >
      <div className="ds-container">
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 3.5rem auto' }}>
          <Tag type="warm-gray" size="md" style={{ marginBottom: '1rem' }}>
            Interactive Ecosystem
          </Tag>
          <h2
            style={{
              fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)',
              fontWeight: 600,
              color: 'var(--ds-text-primary)',
              margin: '0 0 1rem 0',
              lineHeight: 1.2,
            }}
          >
            Practice & Mastery Suite
          </h2>
          <p style={{ fontSize: '1.0625rem', color: 'var(--ds-text-secondary)', lineHeight: 1.6, margin: 0 }}>
            Companion tools designed to reinforce engineering intuition, interview readiness, and hands-on coding mastery.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="ds-responsive-quick-grid">
          {quickAccessItems.map((item) => (
            <div
              key={item.id}
              className="ds-glass-panel"
              style={{
                padding: '1.75rem',
                borderRadius: '4px',
                display: 'flex',
                flexDirection: 'column',
                position: 'relative',
                border: '1px solid var(--ds-border-strong)',
              }}
            >
              {/* Header */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '1.25rem',
                }}
              >
                <div
                  style={{
                    color: item.status === 'available' ? 'var(--ds-cyan)' : 'var(--ds-text-muted)',
                    background: 'var(--ds-bg-surface-elevated)',
                    padding: '10px',
                    borderRadius: '4px',
                    border: '1px solid var(--ds-border-subtle)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {iconMap[item.iconType]}
                </div>
                <Tag
                  type={item.status === 'available' ? 'cyan' : 'cool-gray'}
                  size="sm"
                >
                  {item.badge}
                </Tag>
              </div>

              {/* Title & Category */}
              <div
                style={{
                  fontSize: '0.75rem',
                  fontFamily: 'var(--ds-font-mono)',
                  color: 'var(--ds-text-muted)',
                  textTransform: 'uppercase',
                  marginBottom: '4px',
                }}
              >
                {item.category}
              </div>

              <h3
                style={{
                  fontSize: '1.25rem',
                  fontWeight: 600,
                  color: 'var(--ds-text-primary)',
                  margin: '0 0 0.75rem 0',
                }}
              >
                {item.title}
              </h3>

              {/* Description */}
              <p
                style={{
                  fontSize: '0.875rem',
                  color: 'var(--ds-text-secondary)',
                  lineHeight: 1.5,
                  margin: '0 0 1.5rem 0',
                  flexGrow: 1,
                }}
              >
                {item.description}
              </p>

              {/* Action Button */}
              {item.id === 'question-bank' ? (
                <Link href="/question-bank" passHref legacyBehavior>
                  <Button
                    kind="primary"
                    size="md"
                    renderIcon={ArrowRight}
                    style={{
                      width: '100%',
                      fontSize: '0.875rem',
                      backgroundColor: '#0f62fe',
                    }}
                  >
                    Open Question Bank
                  </Button>
                </Link>
              ) : item.id === 'quiz-arena' ? (
                <Link href="/quiz-arena" passHref legacyBehavior>
                  <Button
                    kind="primary"
                    size="md"
                    renderIcon={ArrowRight}
                    style={{
                      width: '100%',
                      fontSize: '0.875rem',
                      backgroundColor: '#0f62fe',
                    }}
                  >
                    Enter Quiz Arena
                  </Button>
                </Link>
              ) : item.id === 'ask-di' ? (
                <Link href="/ask-di" passHref legacyBehavior>
                  <Button
                    kind="primary"
                    size="md"
                    renderIcon={ArrowRight}
                    style={{
                      width: '100%',
                      fontSize: '0.875rem',
                      background: 'linear-gradient(135deg, var(--ds-cyan), var(--ds-purple))',
                      border: 'none',
                    }}
                  >
                    Launch Ask DI (AI Mentor)
                  </Button>
                </Link>
              ) : item.id === 'pdf-notes' ? (
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(52px, 1fr))',
                    gap: '0.4rem',
                  }}
                >
                  {[1, 2, 3, 4, 5].map((n) => (
                    <a
                      key={n}
                      href={`/notes/module-${n}-notes.pdf`}
                      download={`module-${n}-notes.pdf`}
                      aria-label={`Download Module ${n} PDF notes`}
                      style={{ textDecoration: 'none' }}
                    >
                      <Button
                        kind="primary"
                        size="md"
                        style={{
                          width: '100%',
                          fontSize: '0.8rem',
                          backgroundColor: '#0f62fe',
                          justifyContent: 'center',
                          paddingInline: '0.4rem',
                        }}
                      >
                        {`M${n} PDF`}
                      </Button>
                    </a>
                  ))}
                </div>
              ) : (
                <Link href="/real-world-tasks" passHref legacyBehavior>
                  <Button
                    kind="primary"
                    size="md"
                    renderIcon={ArrowRight}
                    style={{
                      width: '100%',
                      fontSize: '0.875rem',
                      backgroundColor: '#0f62fe',
                    }}
                  >
                    Start Real-World Tasks
                  </Button>
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}
