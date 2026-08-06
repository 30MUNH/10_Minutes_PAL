import { OnboardingUseCase, OnboardingInput } from './onboarding';
import { WorkflowStep, PartialFinding, WorkflowRunStatus, WorkflowDefinition } from './workflow';
import { GeneratedResult } from './result';
import { AnalyticsEvent } from './analytics';

export type OnboardingStep =
  | 'idle'
  | 'outcome_selected'
  | 'input_ready'
  | 'validation_error'
  | 'run_starting'
  | 'run_in_progress'
  | 'partial_result_available'
  | 'run_cancelled'
  | 'run_failed'
  | 'run_completed'
  | 'result_viewed'
  | 'refinement_in_progress'
  | 'result_refined'
  | 'workflow_revealed'
  | 'result_saved'
  | 'result_shared';

export interface OnboardingState {
  step: OnboardingStep;
  selectedUseCase?: OnboardingUseCase;
  input?: OnboardingInput;
  inputError?: string;
  workflowRunStatus: WorkflowRunStatus;
  runStartTime?: number;
  currentStepIndex: number;
  workflowSteps: WorkflowStep[];
  partialFindings: PartialFinding[];
  result?: GeneratedResult;
  workflowDefinition?: WorkflowDefinition;
  hasQualityReviewer: boolean;
  savedResults: GeneratedResult[];
  events: AnalyticsEvent[];
}

export type OnboardingAction =
  | { type: 'SELECT_OUTCOME'; useCase: OnboardingUseCase }
  | { type: 'SUBMIT_INPUT'; input: OnboardingInput }
  | { type: 'VALIDATION_ERROR'; error: string }
  | { type: 'START_RUN' }
  | { type: 'ADVANCE_STEP'; stepIndex: number; preview?: string }
  | { type: 'EMIT_PARTIAL_FINDING'; finding: PartialFinding }
  | { type: 'COMPLETE_RUN'; result: GeneratedResult }
  | { type: 'CANCEL_RUN' }
  | { type: 'FAIL_RUN'; reason: string }
  | { type: 'VIEW_RESULT' }
  | { type: 'START_REFINEMENT' }
  | { type: 'COMPLETE_REFINEMENT'; updatedResult: GeneratedResult }
  | { type: 'SWITCH_VERSION'; versionIndex: number }
  | { type: 'SAVE_RESULT' }
  | { type: 'SHARE_RESULT' }
  | { type: 'REVEAL_WORKFLOW' }
  | { type: 'TOGGLE_QUALITY_REVIEWER' }
  | { type: 'RESET' };
