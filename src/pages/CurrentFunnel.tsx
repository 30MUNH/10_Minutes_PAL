import React from 'react';
import { AppShell } from '../components/AppShell';
import { currentFunnelStages } from '../data/funnelData';

export const CurrentFunnelPage: React.FC = () => {
  return (
    <AppShell>
      <div style={{ maxWidth: '960px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '28px', fontWeight: 700, marginBottom: '8px' }}>Current Onboarding Funnel Diagnosis</h1>
        <p style={{ fontSize: '15px', color: 'var(--color-text-secondary)', marginBottom: '24px' }}>
          Reconstruction of PAL&apos;s current first-run journey from official documentation evidence.
        </p>

        <div style={{ padding: '14px 18px', background: 'var(--color-warning-bg)', border: '1px solid #ffe58f', borderRadius: 'var(--radius-sm)', marginBottom: '24px', fontSize: '13px', color: 'var(--color-warning)' }}>
          ⚠️ <strong>Illustrative Model — Not PAL Production Data</strong> — PAL production conversion percentages, drop-off rates, and stage durations are not publicly available. All numerical values on this page (including drop-off percentages and friction severity ratings) are hypothesized illustrative models created for this case study audit. They do not represent measured PAL production behavior.
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {currentFunnelStages.map(stage => (
            <div key={stage.id} className="pal-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', flexWrap: 'wrap', gap: '8px' }}>
                <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 700 }}>{stage.stageName}</h3>
                <span
                  style={{
                    padding: '4px 10px',
                    borderRadius: 'var(--radius-full)',
                    fontSize: '12px',
                    fontWeight: 700,
                    background: stage.frictionSeverity === 'Critical' ? 'var(--color-danger-bg)' : stage.frictionSeverity === 'High' ? 'var(--color-warning-bg)' : 'var(--color-surface-subtle)',
                    color: stage.frictionSeverity === 'Critical' ? 'var(--color-danger)' : stage.frictionSeverity === 'High' ? 'var(--color-warning)' : 'var(--color-text-secondary)',
                  }}
                >
                  Friction: {stage.frictionSeverity} (Drop-off ~{stage.hypothesizedDropoffPct})
                </span>
              </div>
              <p style={{ margin: '6px 0', fontSize: '14px', color: 'var(--color-text-primary)' }}><strong>User Objective:</strong> {stage.userObjective}</p>
              <p style={{ margin: '6px 0', fontSize: '14px', color: 'var(--color-text-primary)' }}><strong>Required Action:</strong> {stage.requiredAction}</p>
              <p style={{ margin: '6px 0', fontSize: '14px', color: 'var(--color-text-secondary)' }}>
                <strong>Concepts Introduced:</strong> {stage.conceptsIntroduced.join(', ')}
              </p>
              <div style={{ marginTop: '12px', padding: '10px 14px', background: 'var(--color-surface-muted)', borderLeft: '3px solid var(--color-accent)', borderRadius: '0 var(--radius-xs) var(--radius-xs) 0', fontSize: '13px', color: 'var(--color-text-secondary)' }}>
                <strong style={{ color: 'var(--color-accent)' }}>Redesign Response:</strong> {stage.proposedRedesignResponse}
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
};
