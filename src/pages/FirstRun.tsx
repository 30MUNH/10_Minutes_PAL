import React, { useReducer } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { useCases } from '../data/useCases';
import { onboardingReducer, initialOnboardingState } from '../engine/onboardingReducer';
import { saveStateToStorage } from '../storage/persistence';
import { OnboardingUseCase } from '../types/onboarding';

export const FirstRunPage: React.FC = () => {
  const [state, dispatch] = useReducer(onboardingReducer, initialOnboardingState);
  const navigate = useNavigate();

  const handleSelectOutcome = (useCase: OnboardingUseCase) => {
    dispatch({ type: 'SELECT_OUTCOME', useCase });
    const newState = onboardingReducer(state, { type: 'SELECT_OUTCOME', useCase });
    saveStateToStorage(newState);

    if (useCase.id === 'competitive_research') {
      navigate('/first-run/input');
    } else {
      alert(`For this case study prototype, the competitive research path ("${useCases[0].title}") receives the deepest implementation. Redirecting to competitive research input.`);
      navigate('/first-run/input');
    }
  };

  return (
    <AppShell>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <h1 style={{ marginBottom: '8px', fontSize: '28px', fontWeight: 700 }}>
            What would you like PAL to complete for you today?
          </h1>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '15px', margin: 0 }}>
            Choose a business outcome below. PAL will execute a pre-configured multi-agent workflow for you.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {useCases.map(uc => (
            <div
              key={uc.id}
              onClick={() => handleSelectOutcome(uc)}
              className="pal-card"
              style={{
                borderColor: uc.recommended ? 'var(--color-accent)' : 'var(--color-surface-card-border)',
                borderWidth: uc.recommended ? '2px' : '1px',
                cursor: 'pointer',
                position: 'relative',
              }}
            >
              {uc.recommended && (
                <span
                  style={{
                    position: 'absolute',
                    top: '16px',
                    right: '16px',
                    background: 'var(--color-accent)',
                    color: '#ffffff',
                    padding: '4px 10px',
                    borderRadius: 'var(--radius-full)',
                    fontSize: '11px',
                    fontWeight: 700,
                  }}
                >
                  RECOMMENDED GOLDEN PATH
                </span>
              )}
              <h3 style={{ margin: '0 0 4px 0', color: 'var(--color-text-primary)', fontSize: '18px' }}>
                {uc.title}
              </h3>
              <div style={{ fontSize: '12px', color: 'var(--color-accent)', fontWeight: 700, marginBottom: '8px' }}>
                {uc.subtitle}
              </div>
              <p style={{ margin: '0 0 12px 0', fontSize: '14px', color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>
                {uc.description}
              </p>
              <div style={{ fontSize: '13px', color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <strong style={{ color: 'var(--color-text-secondary)' }}>Expected Deliverable:</strong> {uc.expectedOutputs[0]}
              </div>
              <div style={{ marginTop: '16px', display: 'flex', justifyContent: 'flex-end' }}>
                <button className="btn-pal-primary">
                  Select Outcome & Continue →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
};
