import { describe, it, expect, beforeEach } from 'vitest';
import { saveStateToStorage, loadStateFromStorage, clearPrototypeStorage } from '../../storage/persistence';
import { initialOnboardingState } from '../../engine/onboardingReducer';
import { useCases } from '../../data/useCases';

describe('storage persistence', () => {
  beforeEach(() => {
    clearPrototypeStorage();
  });

  it('saves and loads prototype state from localStorage', () => {
    const testState = {
      ...initialOnboardingState,
      step: 'outcome_selected' as const,
      selectedUseCase: useCases[0],
    };

    saveStateToStorage(testState);
    const loaded = loadStateFromStorage();

    expect(loaded).toBeDefined();
    expect(loaded?.step).toBe('outcome_selected');
    expect(loaded?.selectedUseCase?.id).toBe(useCases[0].id);
  });

  it('clears storage correctly', () => {
    saveStateToStorage({ ...initialOnboardingState, step: 'outcome_selected' });
    clearPrototypeStorage();
    const loaded = loadStateFromStorage();
    expect(loaded).toBeNull();
  });
});
