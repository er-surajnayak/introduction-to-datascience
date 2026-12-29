'use client';

import React from 'react';
import { Tag, Button } from '@carbon/react';
import { Download, DocumentPdf } from '@carbon/icons-react';
import { courseConfig } from '@/data/courseData';

// Page counts / sizes of the generated PDFs in public/notes/
const pdfMeta: Record<number, { pages: number; size: string }> = {
  1: { pages: 43, size: '0.85 MB' },
  2: { pages: 58, size: '1.32 MB' },
  3: { pages: 67, size: '1.56 MB' },
  4: { pages: 34, size: '0.75 MB' },
  5: { pages: 37, size: '0.92 MB' },
};

export function PdfDownloadSection() {
  return (
    <section
      id="pdf-notes"
      aria-label="Download study PDFs"
      style={{
        padding: '4rem 0',
        background: 'var(--ds-bg-surface, var(--ds-bg-core))',
        borderTop: '2px solid #0f62fe',
        borderBottom: '1px solid var(--ds-border-subtle)',
        scrollMarginTop: '3.5rem',
      }}
    >
      <div className="ds-container">
        <div style={{ textAlign: 'center', maxWidth: '760px', margin: '0 auto 2.5rem auto' }}>
          <Tag type="blue" size="md" style={{ marginBottom: '1rem' }}>
            Exam Study Material · Free Download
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
            Download Study PDFs
          </h2>
          <p style={{ fontSize: '1.0625rem', color: 'var(--ds-text-secondary)', lineHeight: 1.6, margin: 0 }}>
            Complete printable notes for every module — objectives, definitions, deep dive,
            formula sheet, rapid revision and practice questions. Pick your module and download.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 210px), 1fr))',
            gap: '1rem',
          }}
        >
          {courseConfig.modules.map((m) => {
            const meta = pdfMeta[m.moduleNumber];
            const href = `/notes/module-${m.moduleNumber}-notes.pdf`;
            return (
              <div
                key={m.id}
                className="ds-glass-panel"
                style={{
                  padding: '1.5rem 1.25rem',
                  borderRadius: '4px',
                  border: '1px solid var(--ds-border-strong)',
                  display: 'flex',
                  flexDirection: 'column',
                  minWidth: 0,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '1rem',
                  }}
                >
                  <span
                    style={{
                      color: '#0f62fe',
                      background: 'var(--ds-bg-surface-elevated)',
                      padding: '10px',
                      borderRadius: '4px',
                      border: '1px solid var(--ds-border-subtle)',
                      display: 'flex',
                    }}
                  >
                    <DocumentPdf size={28} />
                  </span>
                  <Tag type="cyan" size="sm">
                    Module {m.moduleNumber}
                  </Tag>
                </div>

                <h3
                  style={{
                    fontSize: '1.0625rem',
                    fontWeight: 600,
                    color: 'var(--ds-text-primary)',
                    margin: '0 0 0.5rem 0',
                    lineHeight: 1.35,
                  }}
                >
                  {m.title}
                </h3>
                <p
                  style={{
                    fontSize: '0.8125rem',
                    color: 'var(--ds-text-secondary)',
                    lineHeight: 1.5,
                    margin: '0 0 1.25rem 0',
                    flexGrow: 1,
                  }}
                >
                  {m.topics.length} topics · {meta.pages} pages · {meta.size} · PDF
                </p>

                <a
                  href={href}
                  download={`module-${m.moduleNumber}-notes.pdf`}
                  aria-label={`Download Module ${m.moduleNumber} study PDF — ${m.title}`}
                  style={{ textDecoration: 'none' }}
                >
                  <Button
                    kind="primary"
                    size="lg"
                    renderIcon={Download}
                    style={{
                      width: '100%',
                      fontSize: '0.9375rem',
                      fontWeight: 600,
                      backgroundColor: '#0f62fe',
                      justifyContent: 'center',
                    }}
                  >
                    Download PDF
                  </Button>
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
