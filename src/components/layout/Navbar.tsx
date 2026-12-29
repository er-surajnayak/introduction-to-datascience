'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Header,
  HeaderName,
  HeaderNavigation,
  HeaderMenuItem,
  HeaderGlobalBar,
  HeaderGlobalAction,
  HeaderMenuButton,
  SideNav,
  SideNavItems,
  SideNavLink,
  Tag,
  Modal,
  ProgressBar,
} from '@carbon/react';
import {
  Help,
  DataRefinery,
} from '@carbon/icons-react';
import { useCourseProgress } from '@/context/CourseProgressContext';
import { ThemeToggle } from './ThemeToggle';

export function Navbar() {
  const [isSideNavExpanded, setIsSideNavExpanded] = useState(false);
  const [infoModal, setInfoModal] = useState<{ isOpen: boolean; title: string; desc: string }>({
    isOpen: false,
    title: '',
    desc: '',
  });

  const pathname = usePathname();
  const { completedCount, totalCount, overallProgress } = useCourseProgress();

  const handleOpenInfo = (title: string, desc: string) => {
    setInfoModal({
      isOpen: true,
      title,
      desc,
    });
  };

  return (
    <>
      <Header aria-label="Data Science Notes - Introduction to Data Science" className="ds-glass-panel">
        <HeaderMenuButton
          aria-label={isSideNavExpanded ? 'Close navigation' : 'Open navigation'}
          onClick={() => setIsSideNavExpanded(!isSideNavExpanded)}
          isActive={isSideNavExpanded}
          aria-expanded={isSideNavExpanded}
        />
        
        <Link href="/" passHref legacyBehavior>
          <HeaderName prefix="DATA SCIENCE">
            <span style={{ color: 'var(--ds-cyan)', fontWeight: 600, marginLeft: '4px' }}>
              NOTES
            </span>
          </HeaderName>
        </Link>

        <HeaderNavigation aria-label="Course Navigation">
          <Link href="/" passHref legacyBehavior>
            <HeaderMenuItem isActive={pathname === '/'}>Dashboard</HeaderMenuItem>
          </Link>
          <HeaderMenuItem href="/#modules">Modules</HeaderMenuItem>
          <HeaderMenuItem href="/#pdf-notes">PDF Notes</HeaderMenuItem>
          <Link href="/question-bank" passHref legacyBehavior>
            <HeaderMenuItem href="/question-bank">
              Question Bank
              <Tag type="cyan" size="sm" style={{ marginLeft: '6px', fontSize: '0.65rem' }}>
                Units 1-5
              </Tag>
            </HeaderMenuItem>
          </Link>
          <Link href="/quiz-arena" passHref legacyBehavior>
            <HeaderMenuItem href="/quiz-arena" isActive={pathname === '/quiz-arena'}>
              Quiz Arena
              <Tag type="cyan" size="sm" style={{ marginLeft: '6px', fontSize: '0.65rem' }}>
                Live
              </Tag>
            </HeaderMenuItem>
          </Link>
          <Link href="/real-world-tasks" passHref legacyBehavior>
            <HeaderMenuItem href="/real-world-tasks" isActive={pathname === '/real-world-tasks'}>
              Real-World Tasks
              <Tag type="cyan" size="sm" style={{ marginLeft: '6px', fontSize: '0.65rem' }}>
                Live
              </Tag>
            </HeaderMenuItem>
          </Link>
          <Link href="/ask-di" passHref legacyBehavior>
            <HeaderMenuItem href="/ask-di" isActive={pathname === '/ask-di'}>
              AI Tutor
              <Tag type="cyan" size="sm" style={{ marginLeft: '6px', fontSize: '0.65rem' }}>
                AI
              </Tag>
            </HeaderMenuItem>
          </Link>
        </HeaderNavigation>

        <HeaderGlobalBar>
          {/* Progress Pill (Visible on tablet & desktop, hidden on compact phones) */}
          <div
            className="cds--header__global-item ds-hide-on-mobile"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '4px 12px',
              background: 'var(--ds-bg-surface-elevated)',
              border: '1px solid var(--ds-border-subtle)',
              marginRight: '8px',
              fontSize: '0.8125rem',
              borderRadius: '2px',
            }}
            title={`Course Progress: ${completedCount} of ${totalCount} Modules completed`}
          >
            <DataRefinery size={16} style={{ color: 'var(--ds-cyan)' }} />
            <span style={{ fontFamily: 'var(--ds-font-mono)', fontSize: '0.75rem', color: 'var(--ds-text-secondary)' }}>
              {completedCount}/{totalCount} DONE
            </span>
            <div style={{ width: '50px' }}>
              <ProgressBar
                value={overallProgress}
                max={100}
                size="small"
                hideLabel
                label="Overall Progress"
                status={overallProgress === 100 ? 'finished' : 'active'}
              />
            </div>
          </div>

          <ThemeToggle />

          <HeaderGlobalAction
            aria-label="Platform Info"
            tooltipAlignment="end"
            onClick={() =>
              handleOpenInfo(
                'About These Notes',
                'These notes are a next-generation interactive learning laboratory for 2nd-year engineering students. Bridging mathematical models, interactive visualizers, and production Python code.'
              )
            }
          >
            <Help size={20} />
          </HeaderGlobalAction>
        </HeaderGlobalBar>

        {/* Mobile SideNav Drawer */}
        <SideNav
          aria-label="Side navigation"
          expanded={isSideNavExpanded}
          isPersistent={false}
          onOverlayClick={() => setIsSideNavExpanded(false)}
        >
          <SideNavItems>
            <div style={{ padding: '1rem', borderBottom: '1px solid var(--ds-border-subtle)' }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--ds-cyan)', fontFamily: 'var(--ds-font-mono)', marginBottom: '4px' }}>
                COURSE PROGRESS: {completedCount}/{totalCount}
              </div>
              <ProgressBar
                value={overallProgress}
                max={100}
                size="small"
                hideLabel
                label="Progress"
                status={overallProgress === 100 ? 'finished' : 'active'}
              />
            </div>

            <Link href="/" passHref legacyBehavior>
              <SideNavLink
                isActive={pathname === '/'}
                onClick={() => setIsSideNavExpanded(false)}
              >
                Dashboard
              </SideNavLink>
            </Link>
            <SideNavLink
              href="/#modules"
              onClick={() => setIsSideNavExpanded(false)}
            >
              Modules (5)
            </SideNavLink>
            <SideNavLink
              href="/#pdf-notes"
              onClick={() => setIsSideNavExpanded(false)}
            >
              Download PDF Notes
            </SideNavLink>
            <SideNavLink
              href="/#journey"
              onClick={() => setIsSideNavExpanded(false)}
            >
              Learning Journey
            </SideNavLink>
            <Link href="/question-bank" passHref legacyBehavior>
              <SideNavLink
                href="/question-bank"
                onClick={() => setIsSideNavExpanded(false)}
              >
                Question Bank (Units 1-5)
              </SideNavLink>
            </Link>
            <Link href="/quiz-arena" passHref legacyBehavior>
              <SideNavLink
                href="/quiz-arena"
                isActive={pathname === '/quiz-arena'}
                onClick={() => setIsSideNavExpanded(false)}
              >
                Quiz Arena
              </SideNavLink>
            </Link>
            <Link href="/real-world-tasks" passHref legacyBehavior>
              <SideNavLink
                href="/real-world-tasks"
                isActive={pathname === '/real-world-tasks'}
                onClick={() => setIsSideNavExpanded(false)}
              >
                Real-World Tasks
              </SideNavLink>
            </Link>
            <Link href="/ask-di" passHref legacyBehavior>
              <SideNavLink
                href="/ask-di"
                isActive={pathname === '/ask-di'}
                onClick={() => setIsSideNavExpanded(false)}
              >
                AI Tutor
              </SideNavLink>
            </Link>
          </SideNavItems>
        </SideNav>
      </Header>

      {/* Feature Notification Modal */}
      <Modal
        open={infoModal.isOpen}
        modalHeading={infoModal.title}
        primaryButtonText="Got it"
        onRequestClose={() => setInfoModal({ isOpen: false, title: '', desc: '' })}
        onRequestSubmit={() => setInfoModal({ isOpen: false, title: '', desc: '' })}
        size="sm"
        passiveModal={false}
      >
        <p style={{ marginTop: '1rem', color: 'var(--ds-text-secondary)', lineHeight: 1.6 }}>
          {infoModal.desc}
        </p>
      </Modal>
    </>
  );
}
