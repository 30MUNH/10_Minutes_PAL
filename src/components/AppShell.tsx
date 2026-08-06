import React from 'react';
import { Navigation } from './Navigation';
import { ResetButton } from './ResetButton';

interface AppShellProps {
  children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({ children }) => {
  return (
    <div className="pal-app-shell">
      <Navigation />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <header
          style={{
            height: 'var(--header-height)',
            borderBottom: '1px solid var(--color-header-border)',
            padding: '0 32px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: 'var(--color-header-bg)',
            marginLeft: 'var(--sidebar-width)',
            zIndex: 10,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontWeight: 700, color: 'var(--color-accent)', fontSize: '16px', letterSpacing: '-0.02em' }}>
              mindpal
            </span>
            <span
              style={{
                fontSize: '12px',
                fontWeight: 500,
                color: 'var(--color-text-secondary)',
                background: 'var(--color-surface-subtle)',
                padding: '2px 10px',
                borderRadius: 'var(--radius-full)',
                border: '1px solid var(--color-surface-card-border)',
              }}
            >
              First 10 Mins Case Study
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <span style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>
              Visual fidelity: Partially verified (SCR-01, SCR-02)
            </span>
            <ResetButton />
          </div>
        </header>
        <main className="pal-main-content">
          {children}
        </main>
      </div>
    </div>
  );
};
