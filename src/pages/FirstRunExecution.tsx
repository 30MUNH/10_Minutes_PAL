import React, { useReducer, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { initialCompetitiveWorkflowSteps } from '../data/workflowSteps';
import { onboardingReducer, initialOnboardingState } from '../engine/onboardingReducer';
import { generateCompetitiveResult } from '../engine/resultGenerator';
import { SimulatedWorkflowEngine } from '../engine/workflowEngine';
import { loadStateFromStorage, saveStateToStorage } from '../storage/persistence';
import { PartialFinding } from '../types/workflow';

export const FirstRunExecutionPage: React.FC = () => {
  const [state, dispatch] = useReducer(onboardingReducer, initialOnboardingState, (init) => {
    const loaded = loadStateFromStorage();
    return loaded ? { ...init, ...loaded } : init;
  });

  const navigate = useNavigate();
  const engineRef = useRef<SimulatedWorkflowEngine | null>(null);

  useEffect(() => {
    if (state.workflowSteps.length === 0) {
      initialCompetitiveWorkflowSteps.forEach((_, idx) => {
        dispatch({ type: 'ADVANCE_STEP', stepIndex: idx });
      });
    }

    const companyUrl = state.input?.companyUrl || 'https://example.com';

    engineRef.current = new SimulatedWorkflowEngine(companyUrl, {
      onStepAdvance: (stepIndex, preview) => {
        dispatch({ type: 'ADVANCE_STEP', stepIndex, preview });
      },
      onPartialFinding: (finding: PartialFinding) => {
        dispatch({ type: 'EMIT_PARTIAL_FINDING', finding });
      },
      onComplete: () => {
        const result = generateCompetitiveResult(companyUrl);
        dispatch({ type: 'COMPLETE_RUN', result });
        const finalState = onboardingReducer(state, { type: 'COMPLETE_RUN', result });
        saveStateToStorage(finalState);
        navigate('/first-run/result');
      },
      onError: (reason) => {
        dispatch({ type: 'FAIL_RUN', reason });
      },
    });

    engineRef.current.start();

    return () => {
      if (engineRef.current) {
        engineRef.current.cancel();
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleCancel = () => {
    if (engineRef.current) {
      engineRef.current.cancel();
    }
    dispatch({ type: 'CANCEL_RUN' });
    navigate('/first-run/input');
  };

  const progressPercent = Math.round(((state.currentStepIndex + 1) / initialCompetitiveWorkflowSteps.length) * 100);

  return (
    <AppShell>
      <div className="pal-card" style={{ maxWidth: '700px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <div>
            <h2 style={{ fontSize: '20px', fontWeight: 700, margin: '0 0 4px 0' }}>
              PAL Multi-Agent Workflow Execution
            </h2>
            <div style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>
              Estimated Credit Usage: ~12 credits · Running 6 sequential multi-agent steps
            </div>
          </div>
          <button
            onClick={handleCancel}
            style={{
              padding: '6px 12px',
              background: 'var(--color-danger-bg)',
              color: 'var(--color-danger)',
              border: 'none',
              borderRadius: 'var(--radius-sm)',
              fontWeight: 600,
              fontSize: '13px',
              cursor: 'pointer',
            }}
          >
            Cancel Run
          </button>
        </div>

        {/* Progress Bar */}
        <div style={{ marginBottom: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '6px', fontWeight: 600 }}>
            <span>Execution Progress</span>
            <span style={{ color: 'var(--color-accent)' }}>{progressPercent}%</span>
          </div>
          <div style={{ height: '8px', background: 'var(--color-surface-subtle)', borderRadius: '4px', overflow: 'hidden' }}>
            <div
              style={{
                width: `${progressPercent}%`,
                height: '100%',
                background: 'var(--color-accent)',
                transition: 'width 0.3s ease',
              }}
            />
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
          {initialCompetitiveWorkflowSteps.map((step, idx) => {
            const isCompleted = idx < state.currentStepIndex;
            const isRunning = idx === state.currentStepIndex;
            return (
              <div
                key={step.id}
                style={{
                  padding: '12px 16px',
                  borderRadius: 'var(--radius-sm)',
                  background: isRunning ? 'var(--color-accent-soft)' : isCompleted ? 'var(--color-success-bg)' : 'var(--color-surface-muted)',
                  border: isRunning ? '1px solid var(--color-accent)' : isCompleted ? '1px solid #86efac' : '1px solid var(--color-surface-card-border)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  transition: 'all 0.2s ease',
                }}
              >
                <span style={{ fontSize: '18px' }}>
                  {isCompleted ? '✅' : isRunning ? '⚡' : '⏳'}
                </span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: '14px', color: 'var(--color-text-primary)' }}>
                    {idx + 1}. {step.name} <span style={{ fontWeight: 400, color: 'var(--color-text-muted)' }}>({step.agentName})</span>
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>{step.description}</div>
                </div>
              </div>
            );
          })}
        </div>

        {state.partialFindings.length > 0 && (
          <div style={{ padding: '16px', background: 'var(--color-warning-bg)', border: '1px solid #ffe58f', borderRadius: 'var(--radius-sm)' }}>
            <h4 style={{ margin: '0 0 8px 0', color: 'var(--color-warning)', fontSize: '14px' }}>💡 Early Partial Finding Captured</h4>
            {state.partialFindings.map(pf => (
              <div key={pf.id} style={{ fontSize: '13px', color: 'var(--color-text-secondary)' }}>
                <strong style={{ color: 'var(--color-text-primary)' }}>{pf.title}:</strong> {pf.content}
              </div>
            ))}
          </div>
        )}
      </div>
    </AppShell>
  );
};
