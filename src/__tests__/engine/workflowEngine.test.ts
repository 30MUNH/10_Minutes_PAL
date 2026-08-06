import { describe, it, expect, vi } from 'vitest';
import { SimulatedWorkflowEngine } from '../../engine/workflowEngine';

describe('SimulatedWorkflowEngine', () => {
  it('advances steps and completes run', async () => {
    vi.useFakeTimers();

    const onStepAdvance = vi.fn();
    const onPartialFinding = vi.fn();
    const onComplete = vi.fn();
    const onError = vi.fn();

    const engine = new SimulatedWorkflowEngine('https://testco.com', {
      onStepAdvance,
      onPartialFinding,
      onComplete,
      onError,
    });

    engine.start();

    // Step 0
    expect(onStepAdvance).toHaveBeenCalledWith(0, expect.any(String));

    // Advance 6 steps (1200ms each)
    for (let i = 0; i < 6; i++) {
      vi.advanceTimersByTime(1250);
    }

    expect(onStepAdvance).toHaveBeenCalledTimes(6);
    expect(onPartialFinding).toHaveBeenCalledTimes(1);
    expect(onComplete).toHaveBeenCalledTimes(1);

    vi.useRealTimers();
  });

  it('cancels run mid-execution', () => {
    vi.useFakeTimers();

    const onStepAdvance = vi.fn();
    const onPartialFinding = vi.fn();
    const onComplete = vi.fn();
    const onError = vi.fn();

    const engine = new SimulatedWorkflowEngine('https://testco.com', {
      onStepAdvance,
      onPartialFinding,
      onComplete,
      onError,
    });

    engine.start();
    expect(onStepAdvance).toHaveBeenCalledWith(0, expect.any(String));

    engine.cancel();
    vi.advanceTimersByTime(5000);

    expect(onComplete).not.toHaveBeenCalled();

    vi.useRealTimers();
  });
});
