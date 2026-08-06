import { describe, it, expect } from 'vitest';
import { evaluatePFV10 } from '../../analytics/activation';
import { onboardingReducer, initialOnboardingState } from '../../engine/onboardingReducer';
import { generateCompetitiveResult } from '../../engine/resultGenerator';

describe('evaluatePFV10 activation logic', () => {
  it('returns false for initial unstarted state', () => {
    const evalRes = evaluatePFV10(initialOnboardingState);
    expect(evalRes.isActivated).toBe(false);
    expect(evalRes.hasWorkflowRunCompleted).toBe(false);
  });

  it('returns false if sample data was used', () => {
    let state = onboardingReducer(initialOnboardingState, {
      type: 'SUBMIT_INPUT',
      input: { companyUrl: 'https://acmecloud.io', isSampleData: true },
    });
    state = onboardingReducer(state, { type: 'START_RUN' });
    const res = generateCompetitiveResult('https://acmecloud.io');
    state = onboardingReducer(state, { type: 'COMPLETE_RUN', result: res });
    state = onboardingReducer(state, { type: 'VIEW_RESULT' });
    state = onboardingReducer(state, { type: 'SAVE_RESULT' });

    const evalRes = evaluatePFV10(state);
    expect(evalRes.isActivated).toBe(false);
    expect(evalRes.isUserInput).toBe(false);
    expect(evalRes.reasons).toContain('Input source is sample data, not real user input.');
  });

  it('returns true when all 5 conditions are met for real user input', () => {
    let state = onboardingReducer(initialOnboardingState, {
      type: 'SUBMIT_INPUT',
      input: { companyUrl: 'https://mycompany.com', isSampleData: false },
    });
    state = onboardingReducer(state, { type: 'START_RUN' });
    const res = generateCompetitiveResult('https://mycompany.com');
    state = onboardingReducer(state, { type: 'COMPLETE_RUN', result: res });
    state = onboardingReducer(state, { type: 'VIEW_RESULT' });
    state = onboardingReducer(state, { type: 'SAVE_RESULT' });

    const evalRes = evaluatePFV10(state);
    expect(evalRes.isActivated).toBe(true);
    expect(evalRes.hasWorkflowRunCompleted).toBe(true);
    expect(evalRes.isUserInput).toBe(true);
    expect(evalRes.hasResultBeenViewed).toBe(true);
    expect(evalRes.hasValueActionCompleted).toBe(true);
    expect(evalRes.withinTimeLimit).toBe(true);
  });
});
