import { OnboardingState } from '../types/state';

const STORAGE_KEY = 'pal_redesign_prototype_state_v1';

export function saveStateToStorage(state: OnboardingState): void {
  try {
    const serialized = JSON.stringify({
      step: state.step,
      selectedUseCase: state.selectedUseCase,
      input: state.input,
      hasQualityReviewer: state.hasQualityReviewer,
      savedResults: state.savedResults,
      result: state.result,
      events: state.events,
    });
    localStorage.setItem(STORAGE_KEY, serialized);
  } catch (err) {
    console.warn('Failed to save prototype state to localStorage:', err);
  }
}

export function loadStateFromStorage(): Partial<OnboardingState> | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (err) {
    console.warn('Failed to load prototype state from localStorage:', err);
    return null;
  }
}

export function clearPrototypeStorage(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (err) {
    console.warn('Failed to clear prototype state from localStorage:', err);
  }
}
