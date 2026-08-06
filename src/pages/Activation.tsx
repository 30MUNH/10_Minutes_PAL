import React, { useReducer } from 'react';
import { AppShell } from '../components/AppShell';
import { pfv10Definition, evaluatePFV10 } from '../analytics/activation';
import { EVENT_DESCRIPTIONS } from '../analytics/events';
import { onboardingReducer, initialOnboardingState } from '../engine/onboardingReducer';
import { loadStateFromStorage } from '../storage/persistence';
import { AnalyticsEventName } from '../types/analytics';

export const ActivationPage: React.FC = () => {
  const [state] = useReducer(onboardingReducer, initialOnboardingState, (init) => {
    const loaded = loadStateFromStorage();
    return loaded ? { ...init, ...loaded } : init;
  });

  const evaluation = evaluatePFV10(state);

  return (
    <AppShell>
      <div style={{ maxWidth: '960px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '28px', fontWeight: 700, marginBottom: '8px' }}>Activation Metric & Event Dictionary</h1>
        <p style={{ fontSize: '15px', color: 'var(--color-text-secondary)', marginBottom: '24px' }}>
          Personalized First Value in 10 Minutes (PFV10) definition and 23-event dictionary.
        </p>

        {/* PFV10 Metric Card */}
        <div className="pal-card" style={{ marginBottom: '32px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', flexWrap: 'wrap', gap: '8px' }}>
            <h2 style={{ margin: 0, color: 'var(--color-accent)', fontSize: '20px', fontWeight: 700 }}>
              {pfv10Definition.metricName} ({pfv10Definition.shortCode})
            </h2>
            <span
              style={{
                padding: '4px 12px',
                background: evaluation.isActivated ? 'var(--color-success-bg)' : 'var(--color-warning-bg)',
                color: evaluation.isActivated ? 'var(--color-success)' : 'var(--color-warning)',
                borderRadius: 'var(--radius-full)',
                fontWeight: 700,
                fontSize: '13px',
              }}
            >
              Current Session: {evaluation.isActivated ? 'Activated ✅' : 'Not Yet Activated ⏳'}
            </span>
          </div>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '14px', marginBottom: '16px', lineHeight: 1.5 }}>
            {pfv10Definition.description}
          </p>
          <div style={{ padding: '12px', background: 'var(--color-surface-subtle)', borderRadius: 'var(--radius-sm)', fontFamily: 'monospace', fontSize: '13px', marginBottom: '16px', color: 'var(--color-text-primary)' }}>
            Formula: {pfv10Definition.formula}
          </div>

          <h4 style={{ fontSize: '15px', fontWeight: 600, marginBottom: '8px' }}>Required Conditions for PFV10 Activation:</h4>
          <ul style={{ fontSize: '14px', color: 'var(--color-text-secondary)', paddingLeft: '20px', lineHeight: 1.6 }}>
            <li><strong>workflow_run_completed === true</strong>: Successful execution of multi-agent pipeline</li>
            <li><strong>input_source === &quot;user&quot;</strong>: Real user input submitted (sample data explicitly excluded)</li>
            <li><strong>result_viewed === true</strong>: Final deliverable rendered to the user</li>
            <li><strong>value_action_completed === true</strong>: At least 1 value action (Copy, Save, Export, Share, Refine, etc.) completed</li>
            <li><strong>elapsed_seconds &lt;= 600</strong>: Completed within 10 minutes of workspace creation</li>
          </ul>
        </div>

        {/* Analytics Event Dictionary Table */}
        <h2 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '16px' }}>Analytics Event Dictionary (23 Events)</h2>
        <div className="pal-card" style={{ padding: 0, overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', background: '#fff' }}>
            <thead>
              <tr style={{ background: 'var(--color-surface-subtle)', textAlign: 'left' }}>
                <th style={{ padding: '12px 16px', borderBottom: '1px solid var(--color-surface-card-border)', fontSize: '13px', fontWeight: 600 }}>Event Name</th>
                <th style={{ padding: '12px 16px', borderBottom: '1px solid var(--color-surface-card-border)', fontSize: '13px', fontWeight: 600 }}>Trigger Description</th>
              </tr>
            </thead>
            <tbody>
              {(Object.keys(EVENT_DESCRIPTIONS) as AnalyticsEventName[]).map(evtName => (
                <tr key={evtName}>
                  <td style={{ padding: '10px 16px', borderBottom: '1px solid var(--color-surface-card-border)', fontFamily: 'monospace', fontSize: '13px', color: 'var(--color-accent)', fontWeight: 600 }}>
                    {evtName}
                  </td>
                  <td style={{ padding: '10px 16px', borderBottom: '1px solid var(--color-surface-card-border)', fontSize: '13px', color: 'var(--color-text-secondary)' }}>
                    {EVENT_DESCRIPTIONS[evtName]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AppShell>
  );
};
