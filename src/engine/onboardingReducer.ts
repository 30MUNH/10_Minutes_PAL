import { OnboardingState, OnboardingAction } from '../types/state';
import { AnalyticsEvent, AnalyticsEventName } from '../types/analytics';

export const initialOnboardingState: OnboardingState = {
  step: 'idle',
  workflowRunStatus: 'idle',
  currentStepIndex: 0,
  workflowSteps: [],
  partialFindings: [],
  hasQualityReviewer: true,
  savedResults: [],
  events: [],
};

function createEvent(name: AnalyticsEventName, properties: Record<string, unknown> = {}): AnalyticsEvent {
  return {
    id: `evt_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
    name,
    timestamp: Date.now(),
    properties,
  };
}

export function onboardingReducer(
  state: OnboardingState,
  action: OnboardingAction
): OnboardingState {
  switch (action.type) {
    case 'SELECT_OUTCOME': {
      const evt = createEvent('outcome_selected', {
        useCaseId: action.useCase.id,
        useCaseTitle: action.useCase.title,
      });
      return {
        ...state,
        step: 'outcome_selected',
        selectedUseCase: action.useCase,
        events: [...state.events, evt],
      };
    }

    case 'SUBMIT_INPUT': {
      const isSample = action.input.isSampleData ?? false;
      const evtName: AnalyticsEventName = isSample ? 'sample_data_selected' : 'personal_input_submitted';
      const evt = createEvent(evtName, {
        companyUrl: action.input.companyUrl,
        competitorUrl: action.input.competitorUrl,
        businessGoal: action.input.businessGoal,
      });
      return {
        ...state,
        step: 'input_ready',
        input: action.input,
        inputError: undefined,
        events: [...state.events, evt],
      };
    }

    case 'VALIDATION_ERROR': {
      return {
        ...state,
        step: 'validation_error',
        inputError: action.error,
      };
    }

    case 'START_RUN': {
      const evt = createEvent('workflow_run_started', {
        useCaseId: state.selectedUseCase?.id,
        isSampleData: state.input?.isSampleData ?? false,
      });
      return {
        ...state,
        step: 'run_starting',
        workflowRunStatus: 'running',
        runStartTime: Date.now(),
        currentStepIndex: 0,
        partialFindings: [],
        events: [...state.events, evt],
      };
    }

    case 'ADVANCE_STEP': {
      const updatedSteps = state.workflowSteps.map((step, idx) => {
        if (idx === action.stepIndex) {
          return { ...step, status: 'running' as const };
        }
        if (idx < action.stepIndex) {
          return { ...step, status: 'completed' as const, outputPreview: action.preview };
        }
        return step;
      });

      const evt = createEvent('workflow_step_completed', {
        stepIndex: action.stepIndex,
        stepName: state.workflowSteps[action.stepIndex]?.name,
      });

      return {
        ...state,
        step: 'run_in_progress',
        currentStepIndex: action.stepIndex,
        workflowSteps: updatedSteps,
        events: [...state.events, evt],
      };
    }

    case 'EMIT_PARTIAL_FINDING': {
      const evt = createEvent('partial_result_viewed', {
        findingId: action.finding.id,
        title: action.finding.title,
      });
      return {
        ...state,
        step: 'partial_result_available',
        partialFindings: [...state.partialFindings, action.finding],
        events: [...state.events, evt],
      };
    }

    case 'CANCEL_RUN': {
      const evt = createEvent('workflow_run_cancelled', {
        stepIndex: state.currentStepIndex,
        elapsedSeconds: state.runStartTime ? Math.round((Date.now() - state.runStartTime) / 1000) : 0,
      });
      return {
        ...state,
        step: 'run_cancelled',
        workflowRunStatus: 'cancelled',
        events: [...state.events, evt],
      };
    }

    case 'FAIL_RUN': {
      const evt = createEvent('workflow_run_failed', {
        reason: action.reason,
        stepIndex: state.currentStepIndex,
      });
      return {
        ...state,
        step: 'run_failed',
        workflowRunStatus: 'failed',
        events: [...state.events, evt],
      };
    }

    case 'COMPLETE_RUN': {
      const elapsed = state.runStartTime ? Math.round((Date.now() - state.runStartTime) / 1000) : 8;
      const evt = createEvent('workflow_run_completed', {
        resultId: action.result.id,
        companyName: action.result.companyName,
        elapsedSeconds: elapsed,
        isSampleData: state.input?.isSampleData ?? false,
      });
      const allCompletedSteps = state.workflowSteps.map(s => ({ ...s, status: 'completed' as const }));

      return {
        ...state,
        step: 'run_completed',
        workflowRunStatus: 'completed',
        workflowSteps: allCompletedSteps,
        result: action.result,
        events: [...state.events, evt],
      };
    }

    case 'VIEW_RESULT': {
      const evt = createEvent('result_viewed', {
        resultId: state.result?.id,
      });
      return {
        ...state,
        step: 'result_viewed',
        events: [...state.events, evt],
      };
    }

    case 'START_REFINEMENT': {
      return {
        ...state,
        step: 'refinement_in_progress',
      };
    }

    case 'COMPLETE_REFINEMENT': {
      const evtRefine = createEvent('result_refined', {
        resultId: action.updatedResult.id,
        versionCount: action.updatedResult.versions.length,
      });
      const evtValue = createEvent('value_action_completed', {
        actionType: 'refine',
      });
      return {
        ...state,
        step: 'result_refined',
        result: action.updatedResult,
        events: [...state.events, evtRefine, evtValue],
      };
    }

    case 'SWITCH_VERSION': {
      if (!state.result) return state;
      const updatedResult = {
        ...state.result,
        currentVersionIndex: action.versionIndex,
      };
      return {
        ...state,
        result: updatedResult,
      };
    }

    case 'SAVE_RESULT': {
      if (!state.result) return state;
      const evtSaved = createEvent('result_saved', { resultId: state.result.id });
      const evtValue = createEvent('value_action_completed', { actionType: 'save' });
      const exists = state.savedResults.some(r => r.id === state.result?.id);
      const updatedSaved = exists ? state.savedResults : [...state.savedResults, state.result];

      return {
        ...state,
        step: 'result_saved',
        savedResults: updatedSaved,
        events: [...state.events, evtSaved, evtValue],
      };
    }

    case 'SHARE_RESULT': {
      const evtShare = createEvent('result_shared', { resultId: state.result?.id });
      const evtValue = createEvent('value_action_completed', { actionType: 'share' });
      return {
        ...state,
        step: 'result_shared',
        events: [...state.events, evtShare, evtValue],
      };
    }

    case 'REVEAL_WORKFLOW': {
      const evt = createEvent('workflow_revealed', { resultId: state.result?.id });
      return {
        ...state,
        step: 'workflow_revealed',
        events: [...state.events, evt],
      };
    }

    case 'TOGGLE_QUALITY_REVIEWER': {
      const nextVal = !state.hasQualityReviewer;
      const evt = createEvent('workflow_customized', { property: 'hasQualityReviewer', value: nextVal });
      return {
        ...state,
        hasQualityReviewer: nextVal,
        events: [...state.events, evt],
      };
    }

    case 'RESET': {
      const evt = createEvent('onboarding_exited', { reset: true });
      return {
        ...initialOnboardingState,
        events: [evt],
      };
    }

    default:
      return state;
  }
}
