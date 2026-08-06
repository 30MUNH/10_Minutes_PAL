import React from 'react';
import { AppShell } from '../components/AppShell';

export const DocsPage: React.FC = () => {
  return (
    <AppShell>
      <div style={{ maxWidth: '960px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '28px', fontWeight: 700, marginBottom: '8px' }}>Documentation & Evidence Summary</h1>
        <p style={{ fontSize: '15px', color: 'var(--color-text-secondary)', marginBottom: '24px' }}>
          Mapping of assignment requirements to documentation files and research evidence status.
        </p>

        <div className="pal-card" style={{ marginBottom: '32px' }}>
          <h3 style={{ fontSize: '18px', fontWeight: 700, margin: '0 0 12px 0' }}>Project Verification Status</h3>
          <ul style={{ fontSize: '14px', lineHeight: '1.8', paddingLeft: '20px', color: 'var(--color-text-secondary)' }}>
            <li>Phase A: Foundation, Types, Engines, State Machine (16 states), Router (10 routes) ✅ Complete</li>
            <li>Phase A: Automated Tests (10 test files, 23 tests) ✅ Complete</li>
            <li>Phase A: Analytics (23 events including workflow_run_cancelled) ✅ Complete</li>
            <li>Phase B: Visual Implementation (tokens, components, canvas, result styles) ✅ Complete</li>
            <li>Phase C: Technical Verification (typecheck, lint, test, build) ✅ Complete</li>
            <li>Authenticated PAL visual fidelity: ⚠️ PARTIALLY VERIFIED (SCR-01 and SCR-02 only; SCR-03 through SCR-09 remain missing)</li>
            <li>Funnel data: All numerical drop-off values are illustrative models — not PAL production data</li>
          </ul>
        </div>

        <h3 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '16px' }}>Case Study Documentation Files</h3>
        <div className="pal-card" style={{ padding: 0, overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', background: '#fff' }}>
            <thead>
              <tr style={{ background: 'var(--color-surface-subtle)', textAlign: 'left' }}>
                <th style={{ padding: '12px 16px', borderBottom: '1px solid var(--color-surface-card-border)', fontSize: '13px', fontWeight: 600 }}>File</th>
                <th style={{ padding: '12px 16px', borderBottom: '1px solid var(--color-surface-card-border)', fontSize: '13px', fontWeight: 600 }}>Purpose / Topic</th>
              </tr>
            </thead>
            <tbody>
              <tr><td style={{ padding: '10px 16px', fontFamily: 'monospace', fontSize: '13px', borderBottom: '1px solid var(--color-surface-card-border)' }}>docs/executive-summary.md</td><td style={{ padding: '10px 16px', fontSize: '13px', borderBottom: '1px solid var(--color-surface-card-border)' }}>Executive assignment summary & recommendations</td></tr>
              <tr><td style={{ padding: '10px 16px', fontFamily: 'monospace', fontSize: '13px', borderBottom: '1px solid var(--color-surface-card-border)' }}>docs/pal-ui-evidence-audit.md</td><td style={{ padding: '10px 16px', fontSize: '13px', borderBottom: '1px solid var(--color-surface-card-border)' }}>Evidence table with classifications (PARTIALLY VERIFIED)</td></tr>
              <tr><td style={{ padding: '10px 16px', fontFamily: 'monospace', fontSize: '13px', borderBottom: '1px solid var(--color-surface-card-border)' }}>docs/pal-screen-pattern-inventory.md</td><td style={{ padding: '10px 16px', fontSize: '13px', borderBottom: '1px solid var(--color-surface-card-border)' }}>Screen and component pattern inventory</td></tr>
              <tr><td style={{ padding: '10px 16px', fontFamily: 'monospace', fontSize: '13px', borderBottom: '1px solid var(--color-surface-card-border)' }}>docs/pal-token-audit.md</td><td style={{ padding: '10px 16px', fontSize: '13px', borderBottom: '1px solid var(--color-surface-card-border)' }}>Design-token audit with per-token classification</td></tr>
              <tr><td style={{ padding: '10px 16px', fontFamily: 'monospace', fontSize: '13px', borderBottom: '1px solid var(--color-surface-card-border)' }}>docs/current-onboarding-evidence.md</td><td style={{ padding: '10px 16px', fontSize: '13px', borderBottom: '1px solid var(--color-surface-card-border)' }}>Reconstructed current onboarding journey</td></tr>
              <tr><td style={{ padding: '10px 16px', fontFamily: 'monospace', fontSize: '13px', borderBottom: '1px solid var(--color-surface-card-border)' }}>docs/current-funnel-diagnosis.md</td><td style={{ padding: '10px 16px', fontSize: '13px', borderBottom: '1px solid var(--color-surface-card-border)' }}>Current funnel stages & friction diagnosis (illustrative model)</td></tr>
              <tr><td style={{ padding: '10px 16px', fontFamily: 'monospace', fontSize: '13px', borderBottom: '1px solid var(--color-surface-card-border)' }}>docs/pal-redesign-screen-plan.md</td><td style={{ padding: '10px 16px', fontSize: '13px', borderBottom: '1px solid var(--color-surface-card-border)' }}>Screen-by-screen redesign plan</td></tr>
              <tr><td style={{ padding: '10px 16px', fontFamily: 'monospace', fontSize: '13px', borderBottom: '1px solid var(--color-surface-card-border)' }}>docs/redesigned-first-run.md</td><td style={{ padding: '10px 16px', fontSize: '13px', borderBottom: '1px solid var(--color-surface-card-border)' }}>Redesigned 10-minute golden path timeline</td></tr>
              <tr><td style={{ padding: '10px 16px', fontFamily: 'monospace', fontSize: '13px', borderBottom: '1px solid var(--color-surface-card-border)' }}>docs/activation-metric.md</td><td style={{ padding: '10px 16px', fontSize: '13px', borderBottom: '1px solid var(--color-surface-card-border)' }}>PFV10 activation metric definition & formula</td></tr>
              <tr><td style={{ padding: '10px 16px', fontFamily: 'monospace', fontSize: '13px', borderBottom: '1px solid var(--color-surface-card-border)' }}>docs/analytics-event-dictionary.md</td><td style={{ padding: '10px 16px', fontSize: '13px', borderBottom: '1px solid var(--color-surface-card-border)' }}>23 analytics events with properties</td></tr>
              <tr><td style={{ padding: '10px 16px', fontFamily: 'monospace', fontSize: '13px', borderBottom: '1px solid var(--color-surface-card-border)' }}>docs/experiment-plan.md</td><td style={{ padding: '10px 16px', fontSize: '13px', borderBottom: '1px solid var(--color-surface-card-border)' }}>A/B experiment plan (Control vs Treatment)</td></tr>
              <tr><td style={{ padding: '10px 16px', fontFamily: 'monospace', fontSize: '13px', borderBottom: '1px solid var(--color-surface-card-border)' }}>docs/product-risks.md</td><td style={{ padding: '10px 16px', fontSize: '13px', borderBottom: '1px solid var(--color-surface-card-border)' }}>10 product risks with mitigations</td></tr>
              <tr><td style={{ padding: '10px 16px', fontFamily: 'monospace', fontSize: '13px', borderBottom: '1px solid var(--color-surface-card-border)' }}>docs/missing-pal-ui-screens.md</td><td style={{ padding: '10px 16px', fontSize: '13px', borderBottom: '1px solid var(--color-surface-card-border)' }}>Prioritized screenshot request (useful for future fidelity pass)</td></tr>
              <tr><td style={{ padding: '10px 16px', fontFamily: 'monospace', fontSize: '13px', borderBottom: '1px solid var(--color-surface-card-border)' }}>docs/pal-visual-consistency-review.md</td><td style={{ padding: '10px 16px', fontSize: '13px', borderBottom: '1px solid var(--color-surface-card-border)' }}>Visual consistency review — PARTIALLY VERIFIED</td></tr>
              <tr><td style={{ padding: '10px 16px', fontFamily: 'monospace', fontSize: '13px', borderBottom: '1px solid var(--color-surface-card-border)' }}>docs/research-assumptions.md</td><td style={{ padding: '10px 16px', fontSize: '13px', borderBottom: '1px solid var(--color-surface-card-border)' }}>Research assumptions & limitations</td></tr>
              <tr><td style={{ padding: '10px 16px', fontFamily: 'monospace', fontSize: '13px', borderBottom: '1px solid var(--color-surface-card-border)' }}>docs/verification-results.md</td><td style={{ padding: '10px 16px', fontSize: '13px', borderBottom: '1px solid var(--color-surface-card-border)' }}>Automated test & build verification report</td></tr>
              <tr><td style={{ padding: '10px 16px', fontFamily: 'monospace', fontSize: '13px' }}>README.md</td><td style={{ padding: '10px 16px', fontSize: '13px' }}>Project README with run/test/build instructions</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </AppShell>
  );
};
