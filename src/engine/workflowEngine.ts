import { PartialFinding } from '../types/workflow';
import { initialCompetitiveWorkflowSteps } from '../data/workflowSteps';

export interface WorkflowEngineCallbacks {
  onStepAdvance: (stepIndex: number, preview?: string) => void;
  onPartialFinding: (finding: PartialFinding) => void;
  onComplete: () => void;
  onError: (reason: string) => void;
}

export class SimulatedWorkflowEngine {
  private currentStep = 0;
  private isCancelled = false;
  private timer: ReturnType<typeof setTimeout> | null = null;
  private companyName: string;
  private callbacks: WorkflowEngineCallbacks;

  constructor(companyName: string, callbacks: WorkflowEngineCallbacks) {
    this.companyName = companyName;
    this.callbacks = callbacks;
  }

  public start(): void {
    this.currentStep = 0;
    this.isCancelled = false;
    this.executeNextStep();
  }

  public cancel(): void {
    this.isCancelled = true;
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
  }

  private executeNextStep(): void {
    if (this.isCancelled) return;

    if (this.currentStep >= initialCompetitiveWorkflowSteps.length) {
      this.callbacks.onComplete();
      return;
    }

    const stepIdx = this.currentStep;
    const step = initialCompetitiveWorkflowSteps[stepIdx];
    const preview = `Completed ${step.name} for ${this.companyName}`;

    this.callbacks.onStepAdvance(stepIdx, preview);

    // Emit partial finding on Step 3.
    if (stepIdx === 2) {
      const finding: PartialFinding = {
        id: `pf_${Date.now()}`,
        stepId: step.id,
        title: 'Mindie drafted the workflow spine',
        content: `PAL identified the core client journey for ${this.companyName}: Intake, Framework Application, Client Output, Quality Check, and Delivery.`,
        timestamp: Date.now(),
      };
      this.callbacks.onPartialFinding(finding);
    }

    // Schedule next step (~1.2s per step, total ~7.2s)
    this.timer = setTimeout(() => {
      this.currentStep++;
      this.executeNextStep();
    }, 1200);
  }
}
