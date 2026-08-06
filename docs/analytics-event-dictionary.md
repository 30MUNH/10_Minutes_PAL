# Analytics Event Dictionary (23 Events)

| Event Name | Trigger | Key Properties | Activation Contribution |
|------------|---------|----------------|-------------------------|
| `signup_completed` | Account creation finishes | `user_id`, `onboarding_variant` | Funnel baseline |
| `workspace_created` | Workspace named & saved | `workspace_id` | Funnel baseline |
| `onboarding_started` | First-run screen loaded | `session_id`, `variant` | Funnel step 1 |
| `outcome_selected` | Outcome card clicked | `useCaseId`, `useCaseTitle` | Funnel step 2 |
| `sample_data_selected` | Sample data button clicked | `sampleId`, `companyName` | Tracks sample usage |
| `personal_input_submitted` | Custom URL submitted | `companyUrl`, `businessGoal` | Sets `input_source = "user"` |
| `workflow_run_started` | Execution engine starts | `useCaseId`, `isSampleData` | Funnel step 3 |
| `workflow_step_completed` | Individual step finishes | `stepIndex`, `stepName` | Execution progress |
| `partial_result_viewed` | Partial finding displayed | `findingId`, `title` | Early value indicator |
| `workflow_run_completed` | All steps finished | `resultId`, `elapsedSeconds` | **PFV10 Condition 1** |
| `workflow_run_cancelled` | User clicks Cancel | `stepIndex`, `elapsedSeconds` | Tracks cancellation |
| `workflow_run_failed` | Execution error occurs | `reason`, `stepIndex` | Guardrail metric |
| `result_viewed` | Result page rendered | `resultId` | **PFV10 Condition 3** |
| `refinement_selected` | Refinement button clicked | `refinementType` | Refinement intent |
| `result_refined` | Refinement completes | `versionCount` | **PFV10 Value Action** |
| `value_action_completed` | Any value action done | `actionType` | **PFV10 Condition 4** |
| `result_saved` | Save button clicked | `resultId` | **PFV10 Value Action** |
| `result_copied` | Copy button clicked | `resultId` | **PFV10 Value Action** |
| `result_exported` | Export MD clicked | `resultId` | **PFV10 Value Action** |
| `result_shared` | Share link copied | `resultId` | **PFV10 Value Action** |
| `workflow_revealed` | Reveal button clicked | `resultId` | **PFV10 Value Action** |
| `workflow_customized` | Workflow property toggled | `property`, `value` | **PFV10 Value Action** |
| `onboarding_exited` | Prototype reset or exited | `reset` | Session end |
