import { OnboardingState } from '../types/state';
import { PFV10Evaluation, ActivationDefinition } from '../types/analytics';

export const pfv10Definition: ActivationDefinition = {
  metricName: 'Personalized First Value Rate within 10 Minutes',
  shortCode: 'PFV10',
  description: 'Percentage of new workspace signups who run a successful workflow using their own input, view the deliverable, and complete at least one value action within 600 seconds.',
  formula: '(Users with PFV10 = true) / (Total New Workspace Signups) * 100',
  requiredConditions: {
    workflowRunCompleted: true,
    inputSource: 'user',
    resultViewed: true,
    valueActionCompleted: true,
    elapsedSecondsMax: 600,
  },
};

export function evaluatePFV10(state: OnboardingState): PFV10Evaluation {
  const reasons: string[] = [];

  // Condition 1: workflow_run_completed === true
  const hasWorkflowRunCompleted = state.events.some(e => e.name === 'workflow_run_completed');
  if (!hasWorkflowRunCompleted) {
    reasons.push('Workflow run has not completed successfully.');
  }

  // Condition 2: input_source === "user" (not sample data)
  const isUserInput = state.input ? state.input.isSampleData !== true : false;
  if (!isUserInput) {
    reasons.push('Input source is sample data, not real user input.');
  }

  // Condition 3: result_viewed === true
  const hasResultBeenViewed = state.events.some(e => e.name === 'result_viewed');
  if (!hasResultBeenViewed) {
    reasons.push('Personalized result has not been viewed.');
  }

  // Condition 4: value_action_completed === true
  const hasValueActionCompleted = state.events.some(e => e.name === 'value_action_completed');
  if (!hasValueActionCompleted) {
    reasons.push('No value action (Copy, Save, Export, Share, Refine, etc.) has been completed.');
  }

  // Condition 5: elapsed_seconds <= 600
  const startTime = state.events.find(e => e.name === 'workflow_run_started')?.timestamp || state.runStartTime || Date.now();
  const lastValueActionTime = state.events.filter(e => e.name === 'value_action_completed').slice(-1)[0]?.timestamp || Date.now();
  const elapsedSeconds = Math.round((lastValueActionTime - startTime) / 1000);
  const withinTimeLimit = elapsedSeconds <= 600;

  if (!withinTimeLimit) {
    reasons.push(`Elapsed time (${elapsedSeconds}s) exceeds the 600-second (10-minute) threshold.`);
  }

  const isActivated =
    hasWorkflowRunCompleted &&
    isUserInput &&
    hasResultBeenViewed &&
    hasValueActionCompleted &&
    withinTimeLimit;

  return {
    isActivated,
    reasons,
    elapsedSeconds,
    hasWorkflowRunCompleted,
    isUserInput,
    hasResultBeenViewed,
    hasValueActionCompleted,
    withinTimeLimit,
  };
}
