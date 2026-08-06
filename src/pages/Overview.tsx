import React from 'react';
import { Link } from 'react-router-dom';
import { AppShell } from '../components/AppShell';

export const OverviewPage: React.FC = () => {
  return (
    <AppShell>
      <div style={{ maxWidth: '960px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '28px', fontWeight: 700, marginBottom: '8px', color: 'var(--color-text-primary)' }}>
          PAL / MindPal First 10 Minutes Onboarding Redesign
        </h1>
        <p style={{ fontSize: '15px', color: 'var(--color-text-secondary)', marginBottom: '24px' }}>
          Senior Product Designer, Growth PM, UX Researcher, Product Analytics Lead & Frontend Architect Case Study.
        </p>

        <div className="pal-card" style={{ background: 'var(--color-accent-soft)', borderColor: 'var(--color-accent-border)', marginBottom: '32px' }}>
          <h3 style={{ margin: '0 0 8px 0', color: 'var(--color-accent)', fontSize: '18px', fontWeight: 700 }}>
            Core Assignment Statement
          </h3>
          <p style={{ margin: 0, fontSize: '14px', color: 'var(--color-text-secondary)', lineHeight: 1.6 }}>
            Redesign PAL&apos;s first 10 minutes so a brand-new user hits their first real &quot;wow moment&quot; as fast as possible.
            Diagnose today&apos;s onboarding, cut everything between signup and value, and design the new path.
          </p>
          <div style={{ marginTop: '20px' }}>
            <Link
              to="/first-run"
              className="btn-pal-primary"
              style={{ textDecoration: 'none', padding: '10px 20px', fontSize: '15px' }}
            >
              🚀 Launch Redesigned First-Run Flow (Golden Path)
            </Link>
          </div>
        </div>

        <h2 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '16px' }}>Executive Summary & Recommendations</h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '32px' }}>
          <div className="pal-card">
            <h4 style={{ fontSize: '16px', fontWeight: 600, margin: '0 0 8px 0', color: 'var(--color-text-primary)' }}>Problem Identified</h4>
            <p style={{ fontSize: '14px', color: 'var(--color-text-secondary)', lineHeight: 1.5, margin: 0 }}>
              Current onboarding forces users to understand Workflows vs Agents, configure system prompts, select models, upload knowledge sources, and set up tools before seeing any output.
            </p>
          </div>
          <div className="pal-card">
            <h4 style={{ fontSize: '16px', fontWeight: 600, margin: '0 0 8px 0', color: 'var(--color-text-primary)' }}>Proposed Solution</h4>
            <p style={{ fontSize: '14px', color: 'var(--color-text-secondary)', lineHeight: 1.5, margin: 0 }}>
              Outcome-first onboarding: Ask &quot;What should PAL complete for you today?&quot;, take 1 URL input, run a pre-configured multi-agent workflow, deliver a 6-section brief in &lt; 10s, then reveal the workflow.
            </p>
          </div>
        </div>

        <h2 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '16px' }}>Deliverables & Case Study Route Mapping</h2>
        <div className="pal-card" style={{ padding: 0, overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', background: '#fff' }}>
            <thead>
              <tr style={{ background: 'var(--color-surface-subtle)', textAlign: 'left' }}>
                <th style={{ padding: '12px 16px', borderBottom: '1px solid var(--color-surface-card-border)', fontSize: '13px', fontWeight: 600 }}>Deliverable</th>
                <th style={{ padding: '12px 16px', borderBottom: '1px solid var(--color-surface-card-border)', fontSize: '13px', fontWeight: 600 }}>Route</th>
                <th style={{ padding: '12px 16px', borderBottom: '1px solid var(--color-surface-card-border)', fontSize: '13px', fontWeight: 600 }}>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ padding: '12px 16px', borderBottom: '1px solid var(--color-surface-card-border)', fontSize: '14px' }}>Current Funnel & Drop-off Diagnosis</td>
                <td style={{ padding: '12px 16px', borderBottom: '1px solid var(--color-surface-card-border)', fontSize: '14px' }}><Link to="/current-funnel">/current-funnel</Link></td>
                <td style={{ padding: '12px 16px', borderBottom: '1px solid var(--color-surface-card-border)', fontSize: '13px' }}><span className="badge-published">Complete</span></td>
              </tr>
              <tr>
                <td style={{ padding: '12px 16px', borderBottom: '1px solid var(--color-surface-card-border)', fontSize: '14px' }}>Redesigned First-Run: Outcome Selection</td>
                <td style={{ padding: '12px 16px', borderBottom: '1px solid var(--color-surface-card-border)', fontSize: '14px' }}><Link to="/first-run">/first-run</Link></td>
                <td style={{ padding: '12px 16px', borderBottom: '1px solid var(--color-surface-card-border)', fontSize: '13px' }}><span className="badge-published">Complete</span></td>
              </tr>
              <tr>
                <td style={{ padding: '12px 16px', borderBottom: '1px solid var(--color-surface-card-border)', fontSize: '14px' }}>Redesigned First-Run: Input Form</td>
                <td style={{ padding: '12px 16px', borderBottom: '1px solid var(--color-surface-card-border)', fontSize: '14px' }}><Link to="/first-run/input">/first-run/input</Link></td>
                <td style={{ padding: '12px 16px', borderBottom: '1px solid var(--color-surface-card-border)', fontSize: '13px' }}><span className="badge-published">Complete</span></td>
              </tr>
              <tr>
                <td style={{ padding: '12px 16px', borderBottom: '1px solid var(--color-surface-card-border)', fontSize: '14px' }}>Redesigned First-Run: Execution & Progress</td>
                <td style={{ padding: '12px 16px', borderBottom: '1px solid var(--color-surface-card-border)', fontSize: '14px' }}><Link to="/first-run/execute">/first-run/execute</Link></td>
                <td style={{ padding: '12px 16px', borderBottom: '1px solid var(--color-surface-card-border)', fontSize: '13px' }}><span className="badge-published">Complete</span></td>
              </tr>
              <tr>
                <td style={{ padding: '12px 16px', borderBottom: '1px solid var(--color-surface-card-border)', fontSize: '14px' }}>Redesigned First-Run: Personalized Deliverable</td>
                <td style={{ padding: '12px 16px', borderBottom: '1px solid var(--color-surface-card-border)', fontSize: '14px' }}><Link to="/first-run/result">/first-run/result</Link></td>
                <td style={{ padding: '12px 16px', borderBottom: '1px solid var(--color-surface-card-border)', fontSize: '13px' }}><span className="badge-published">Complete</span></td>
              </tr>
              <tr>
                <td style={{ padding: '12px 16px', borderBottom: '1px solid var(--color-surface-card-border)', fontSize: '14px' }}>Redesigned First-Run: Workflow Reveal</td>
                <td style={{ padding: '12px 16px', borderBottom: '1px solid var(--color-surface-card-border)', fontSize: '14px' }}><Link to="/first-run/workflow">/first-run/workflow</Link></td>
                <td style={{ padding: '12px 16px', borderBottom: '1px solid var(--color-surface-card-border)', fontSize: '13px' }}><span className="badge-published">Complete</span></td>
              </tr>
              <tr>
                <td style={{ padding: '12px 16px', borderBottom: '1px solid var(--color-surface-card-border)', fontSize: '14px' }}>Activation Metric (PFV10) & Event Dictionary</td>
                <td style={{ padding: '12px 16px', borderBottom: '1px solid var(--color-surface-card-border)', fontSize: '14px' }}><Link to="/activation">/activation</Link></td>
                <td style={{ padding: '12px 16px', borderBottom: '1px solid var(--color-surface-card-border)', fontSize: '13px' }}><span className="badge-published">Complete</span></td>
              </tr>
              <tr>
                <td style={{ padding: '12px 16px', borderBottom: '1px solid var(--color-surface-card-border)', fontSize: '14px' }}>A/B Experiment Design & Product Risks</td>
                <td style={{ padding: '12px 16px', borderBottom: '1px solid var(--color-surface-card-border)', fontSize: '14px' }}><Link to="/experiments">/experiments</Link></td>
                <td style={{ padding: '12px 16px', borderBottom: '1px solid var(--color-surface-card-border)', fontSize: '13px' }}><span className="badge-published">Complete</span></td>
              </tr>
              <tr>
                <td style={{ padding: '12px 16px', borderBottom: '1px solid var(--color-surface-card-border)', fontSize: '14px' }}>Documentation & Research Evidence Map</td>
                <td style={{ padding: '12px 16px', borderBottom: '1px solid var(--color-surface-card-border)', fontSize: '14px' }}><Link to="/docs">/docs</Link></td>
                <td style={{ padding: '12px 16px', borderBottom: '1px solid var(--color-surface-card-border)', fontSize: '13px' }}><span className="badge-published">Complete</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </AppShell>
  );
};
