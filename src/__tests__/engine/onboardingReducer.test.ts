import { describe, it, expect } from 'vitest';
import { onboardingReducer, initialOnboardingState } from '../../engine/onboardingReducer';
import { useCases } from '../../data/useCases';
import { generateCompetitiveResult } from '../../engine/resultGenerator';

describe('onboardingReducer state machine', () => {
  it('handles SELECT_OUTCOME transition', () => {
    const uc = useCases[0];
    const state = onboardingReducer(initialOnboardingState, { type: 'SELECT_OUTCOME', useCase: uc });
    expect(state.step).toBe('outcome_selected');
    expect(state.selectedUseCase).toEqual(uc);
    expect(state.events.some(e => e.name === 'outcome_selected')).toBe(true);
  });

  it('handles SUBMIT_INPUT for custom input', () => {
    const input = { companyUrl: 'https://testco.com', isSampleData: false };
    const state = onboardingReducer(initialOnboardingState, { type: 'SUBMIT_INPUT', input });
    expect(state.step).toBe('input_ready');
    expect(state.input).toEqual(input);
    expect(state.events.some(e => e.name === 'personal_input_submitted')).toBe(true);
  });

  it('handles SUBMIT_INPUT for sample data', () => {
    const input = { companyUrl: 'https://acmecloud.io', isSampleData: true };
    const state = onboardingReducer(initialOnboardingState, { type: 'SUBMIT_INPUT', input });
    expect(state.events.some(e => e.name === 'sample_data_selected')).toBe(true);
  });

  it('handles CANCEL_RUN and emits workflow_run_cancelled', () => {
    let state = onboardingReducer(initialOnboardingState, { type: 'START_RUN' });
    state = onboardingReducer(state, { type: 'CANCEL_RUN' });
    expect(state.step).toBe('run_cancelled');
    expect(state.workflowRunStatus).toBe('cancelled');
    expect(state.events.some(e => e.name === 'workflow_run_cancelled')).toBe(true);
    expect(state.events.some(e => e.name === 'workflow_run_failed')).toBe(false);
  });

  it('handles COMPLETE_RUN and VIEW_RESULT', () => {
    const res = generateCompetitiveResult('https://testco.com');
    let state = onboardingReducer(initialOnboardingState, { type: 'COMPLETE_RUN', result: res });
    expect(state.step).toBe('run_completed');
    expect(state.workflowRunStatus).toBe('completed');
    expect(state.result).toBeDefined();

    state = onboardingReducer(state, { type: 'VIEW_RESULT' });
    expect(state.step).toBe('result_viewed');
    expect(state.events.some(e => e.name === 'result_viewed')).toBe(true);
  });

  it('handles RESET to restore initial state', () => {
    let state = onboardingReducer(initialOnboardingState, { type: 'SELECT_OUTCOME', useCase: useCases[0] });
    state = onboardingReducer(state, { type: 'RESET' });
    expect(state.step).toBe('idle');
    expect(state.selectedUseCase).toBeUndefined();
    expect(state.events.some(e => e.name === 'onboarding_exited')).toBe(true);
  });
});
