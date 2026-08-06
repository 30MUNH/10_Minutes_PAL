export type AnalyticsEventName =
  | 'signup_completed'
  | 'workspace_created'
  | 'onboarding_started'
  | 'outcome_selected'
  | 'sample_data_selected'
  | 'personal_input_submitted'
  | 'workflow_run_started'
  | 'workflow_step_completed'
  | 'partial_result_viewed'
  | 'workflow_run_completed'
  | 'workflow_run_cancelled'
  | 'workflow_run_failed'
  | 'result_viewed'
  | 'refinement_selected'
  | 'result_refined'
  | 'value_action_completed'
  | 'result_saved'
  | 'result_copied'
  | 'result_exported'
  | 'result_shared'
  | 'workflow_revealed'
  | 'workflow_customized'
  | 'onboarding_exited';

export interface AnalyticsEvent {
  id: string;
  name: AnalyticsEventName;
  timestamp: number;
  properties: Record<string, unknown>;
}

export interface ActivationDefinition {
  metricName: string;
  shortCode: string;
  description: string;
  formula: string;
  requiredConditions: {
    workflowRunCompleted: boolean;
    inputSource: 'user' | 'sample';
    resultViewed: boolean;
    valueActionCompleted: boolean;
    elapsedSecondsMax: number;
  };
}

export interface PFV10Evaluation {
  isActivated: boolean;
  reasons: string[];
  elapsedSeconds: number;
  hasWorkflowRunCompleted: boolean;
  isUserInput: boolean;
  hasResultBeenViewed: boolean;
  hasValueActionCompleted: boolean;
  withinTimeLimit: boolean;
}
