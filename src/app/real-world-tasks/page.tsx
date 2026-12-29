'use client';

import React from 'react';
import Link from 'next/link';
import { Breadcrumb, BreadcrumbItem, Button, Tag } from '@carbon/react';
import { ArrowLeft } from '@carbon/icons-react';
import { RealWorldTasksView } from '@/components/real-world-tasks/RealWorldTasksView';

export default function RealWorldTasksPage() {
  return (
    <div style={{ padding: '3rem 0 6rem 0', background: 'var(--cds-background)', minHeight: '85vh' }}>
      <div className="ds-container">
        <div style={{ marginBottom: '2rem' }}>
          <Breadcrumb noTrailingSlash aria-label="Breadcrumb navigation">
            <BreadcrumbItem>
              <Link href="/">Dashboard</Link>
            </BreadcrumbItem>
            <BreadcrumbItem isCurrentPage>Real-World Tasks</BreadcrumbItem>
          </Breadcrumb>
        </div>

        {/* Hero Header */}
        <div
          className="ds-glass-panel"
          style={{
            padding: '2.25rem 2rem',
            borderRadius: '6px',
            border: '1px solid var(--ds-border-strong)',
            marginBottom: '2rem',
            background: 'var(--ds-bg-surface)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '8px' }}>
            <Tag type="teal" size="md">Hands-On Practicum</Tag>
            <Tag type="cyan" size="md">10 Self-Contained Tasks</Tag>
          </div>

          <h1 style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.25rem)', fontWeight: 700, color: 'var(--ds-text-primary)', margin: '0 0 0.5rem 0' }}>
            Real-World Data Science Tasks
          </h1>

          <p style={{ fontSize: '1rem', color: 'var(--ds-text-secondary)', maxWidth: '760px', lineHeight: 1.6, margin: 0 }}>
            Practice across all 5 modules using self-contained industry datasets from Campus, Fintech, Healthcare, E-Commerce, and Retail. Copy or download each CSV, work through the guided steps, check your output against verified Python solutions, and track completion locally.
          </p>
        </div>

        <RealWorldTasksView />

        <div style={{ marginTop: '2rem' }}>
          <Link href="/" passHref legacyBehavior>
            <Button kind="secondary" renderIcon={ArrowLeft}>
              Back to Dashboard
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
