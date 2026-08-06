import React from 'react';
import { AppShell } from '../components/AppShell';
import { controlVariant, treatmentVariant, experimentMetrics } from '../data/experimentData';
import { productRisks } from '../data/productRisks';

export const ExperimentsPage: React.FC = () => {
  return (
    <AppShell>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <h1>A/B Experiment Plan & Product Risk Matrix</h1>

        {/* Control vs Treatment */}
        <h2>1. Onboarding A/B Experiment Design</h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
          <div style={{ background: '#fff', padding: '16px', borderRadius: '8px', border: '1px solid #e5e7eb' }}>
            <h3 style={{ margin: '0 0 8px 0', color: '#6b7280' }}>{controlVariant.name}</h3>
            <ol style={{ paddingLeft: '20px', fontSize: '13px', color: '#4b5563' }}>
              {controlVariant.sequence.map((step, i) => <li key={i} style={{ marginBottom: '4px' }}>{step}</li>)}
            </ol>
            <p style={{ fontSize: '12px', color: '#9ca3af', marginTop: '12px' }}>Hypothesis: {controlVariant.hypothesis}</p>
          </div>

          <div style={{ background: '#fff', padding: '16px', borderRadius: '8px', border: '2px solid #5A51E6' }}>
            <h3 style={{ margin: '0 0 8px 0', color: '#5A51E6' }}>{treatmentVariant.name}</h3>
            <ol style={{ paddingLeft: '20px', fontSize: '13px', color: '#111827', fontWeight: '500' }}>
              {treatmentVariant.sequence.map((step, i) => <li key={i} style={{ marginBottom: '4px' }}>{step}</li>)}
            </ol>
            <p style={{ fontSize: '12px', color: '#4f46e5', marginTop: '12px' }}>Hypothesis: {treatmentVariant.hypothesis}</p>
          </div>
        </div>

        {/* Experiment Metrics */}
        <h3>Target Experiment Metrics & Guardrails</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse', background: '#fff', border: '1px solid #e5e7eb', marginBottom: '32px' }}>
          <thead>
            <tr style={{ background: '#f9fafb', textAlign: 'left' }}>
              <th style={{ padding: '10px', borderBottom: '1px solid #e5e7eb' }}>Metric</th>
              <th style={{ padding: '10px', borderBottom: '1px solid #e5e7eb' }}>Type</th>
              <th style={{ padding: '10px', borderBottom: '1px solid #e5e7eb' }}>Description</th>
              <th style={{ padding: '10px', borderBottom: '1px solid #e5e7eb' }}>Target</th>
            </tr>
          </thead>
          <tbody>
            {experimentMetrics.map(m => (
              <tr key={m.name}>
                <td style={{ padding: '8px 10px', borderBottom: '1px solid #f3f4f6', fontWeight: 'bold', fontSize: '13px' }}>{m.name}</td>
                <td style={{ padding: '8px 10px', borderBottom: '1px solid #f3f4f6', fontSize: '12px' }}>
                  <span style={{ padding: '2px 6px', borderRadius: '4px', background: m.type === 'primary' ? '#dcfce7' : m.type === 'guardrail' ? '#fee2e2' : '#f3f4f6' }}>
                    {m.type}
                  </span>
                </td>
                <td style={{ padding: '8px 10px', borderBottom: '1px solid #f3f4f6', fontSize: '13px' }}>{m.description}</td>
                <td style={{ padding: '8px 10px', borderBottom: '1px solid #f3f4f6', fontSize: '13px', color: '#5A51E6', fontWeight: 'bold' }}>{m.target}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Risk Matrix */}
        <h2>2. Product Risk Matrix (10 Risks Identified)</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {productRisks.map(r => (
            <div key={r.id} style={{ background: '#fff', padding: '16px', borderRadius: '8px', border: '1px solid #e5e7eb' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                <h4 style={{ margin: 0 }}>{r.title}</h4>
                <div style={{ fontSize: '12px' }}>
                  Prob: <strong>{r.probability}</strong> · Impact: <strong style={{ color: r.impact === 'High' ? 'red' : 'inherit' }}>{r.impact}</strong>
                </div>
              </div>
              <p style={{ margin: '4px 0', fontSize: '13px', color: '#4b5563' }}><strong>Early Warning Signal:</strong> {r.earlyWarningSignal}</p>
              <p style={{ margin: '4px 0', fontSize: '13px', color: '#166534' }}><strong>Mitigation:</strong> {r.mitigation}</p>
              <div style={{ fontSize: '11px', color: '#9ca3af', marginTop: '4px' }}>Owner: {r.owner}</div>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
};
