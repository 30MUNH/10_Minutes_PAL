import React, { useState, useReducer, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { sampleCompanies } from '../data/sampleCompanies';
import { onboardingReducer, initialOnboardingState } from '../engine/onboardingReducer';
import { loadStateFromStorage, saveStateToStorage } from '../storage/persistence';
import { BusinessGoal } from '../types/onboarding';

export const FirstRunInputPage: React.FC = () => {
  const [state, dispatch] = useReducer(onboardingReducer, initialOnboardingState, (init) => {
    const loaded = loadStateFromStorage();
    return loaded ? { ...init, ...loaded } : init;
  });

  const [companyUrl, setCompanyUrl] = useState(state.input?.companyUrl || '');
  const [competitorUrl, setCompetitorUrl] = useState(state.input?.competitorUrl || '');
  const [businessGoal, setBusinessGoal] = useState<BusinessGoal>(state.input?.businessGoal || 'positioning');
  const [error, setError] = useState<string | null>(null);

  const navigate = useNavigate();

  useEffect(() => {
    if (state.input) {
      setCompanyUrl(state.input.companyUrl);
      setCompetitorUrl(state.input.competitorUrl || '');
      setBusinessGoal(state.input.businessGoal || 'positioning');
    }
  }, [state.input]);

  const handleFillSample = (sampleId: string) => {
    const sample = sampleCompanies.find(s => s.id === sampleId) || sampleCompanies[0];
    setCompanyUrl(sample.url);
    setCompetitorUrl(sample.competitorUrl);
    setError(null);

    const inputData = {
      companyUrl: sample.url,
      competitorUrl: sample.competitorUrl,
      businessGoal: 'positioning' as BusinessGoal,
      isSampleData: true,
    };

    dispatch({ type: 'SUBMIT_INPUT', input: inputData });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyUrl.trim()) {
      setError('Please enter a framework, SOP, or offer URL.');
      dispatch({ type: 'VALIDATION_ERROR', error: 'Please enter a framework, SOP, or offer URL.' });
      return;
    }

    const inputData = {
      companyUrl: companyUrl.trim(),
      competitorUrl: competitorUrl.trim() || undefined,
      businessGoal,
      isSampleData: false,
    };

    dispatch({ type: 'SUBMIT_INPUT', input: inputData });
    dispatch({ type: 'START_RUN' });

    const nextState = onboardingReducer(
      onboardingReducer(state, { type: 'SUBMIT_INPUT', input: inputData }),
      { type: 'START_RUN' }
    );
    saveStateToStorage(nextState);

    navigate('/first-run/execute');
  };

  return (
    <AppShell>
      <div className="pal-card" style={{ maxWidth: '640px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '22px', fontWeight: 700, marginBottom: '8px' }}>
          Give Mindie one source of expertise
        </h2>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '14px', marginBottom: '20px' }}>
          PAL will extract your knowledge, design a client intake, orchestrate agents, and package the result as a branded AI workflow.
        </p>

        <div style={{ padding: '12px 16px', background: 'var(--color-surface-subtle)', borderRadius: 'var(--radius-sm)', marginBottom: '24px', border: '1px solid var(--color-surface-card-border)' }}>
          <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--color-text-secondary)', marginBottom: '8px' }}>
            TRY A PAL-STYLE TEMPLATE
          </div>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {sampleCompanies.map(sc => (
              <button
                key={sc.id}
                type="button"
                className="btn-pal-secondary"
                onClick={() => handleFillSample(sc.id)}
                style={{ padding: '4px 10px', fontSize: '12px' }}
              >
                Fill {sc.name}
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', fontWeight: 600, fontSize: '14px', marginBottom: '6px', color: 'var(--color-text-primary)' }}>
              Framework, SOP, or offer URL <span style={{ color: 'var(--color-danger)' }}>*</span>
            </label>
            <input
              type="text"
              className="pal-input"
              value={companyUrl}
              onChange={e => { setCompanyUrl(e.target.value); setError(null); }}
              placeholder="https://your-site.com/framework"
            />
            {error && <div style={{ color: 'var(--color-danger)', fontSize: '12px', marginTop: '6px' }}>{error}</div>}
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', fontWeight: 600, fontSize: '14px', marginBottom: '6px', color: 'var(--color-text-primary)' }}>
              Client outcome or audience (Optional)
            </label>
            <input
              type="text"
              className="pal-input"
              value={competitorUrl}
              onChange={e => setCompetitorUrl(e.target.value)}
              placeholder="Course creators who need a weekly content plan"
            />
          </div>

          <div style={{ marginBottom: '24px' }}>
            <label style={{ display: 'block', fontWeight: 600, fontSize: '14px', marginBottom: '6px', color: 'var(--color-text-primary)' }}>
              First client-facing output (Optional)
            </label>
            <select
              value={businessGoal}
              className="pal-input"
              onChange={e => setBusinessGoal(e.target.value as BusinessGoal)}
            >
              <option value="positioning">Strategy recommendation</option>
              <option value="content_opportunities">Content plan</option>
              <option value="sales_prep">Client readiness checklist</option>
              <option value="new_market">Discovery report</option>
            </select>
          </div>

          <button
            type="submit"
            className="btn-pal-primary"
            style={{ width: '100%', padding: '12px', fontSize: '15px' }}
          >
            Build with Mindie
          </button>
        </form>
      </div>
    </AppShell>
  );
};
