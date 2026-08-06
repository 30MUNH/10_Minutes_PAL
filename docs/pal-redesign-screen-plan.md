# PAL Redesign Screen Plan

## Screen-by-Screen Plan

### Screen 1: Outcome Selection (`/first-run`)
- **Purpose**: Eliminate empty-state paralysis and concept ambiguity.
- **Primary Action**: Click "Research my market or competitors" card.
- **Secondary Action**: Fill sample data toggle, view secondary outcome cards.
- **Analytics Events**: `onboarding_started`, `outcome_selected`.
- **Evidence Traceability**: Replaces current workspace empty state. Visuals blocked pending SCR-02 screenshot.

### Screen 2: Input Form (`/first-run/input`)
- **Purpose**: Collect 1 real user input (Company URL) without setup configuration.
- **Primary Action**: Submit Company URL & Start Run.
- **Secondary Action**: Click "Fill AcmeCloud" sample data button.
- **Analytics Events**: `personal_input_submitted`, `sample_data_selected`, `workflow_run_started`.
- **Evidence Traceability**: Replaces agent/workflow creation forms. Visuals blocked pending SCR-05 (inspector & form controls).

### Screen 3: Progressive Execution (`/first-run/execute`)
- **Purpose**: Provide progress transparency and eliminate wait anxiety.
- **Primary Action**: Watch 6-step progress, view partial finding.
- **Secondary Action**: Click Cancel Run.
- **Analytics Events**: `workflow_step_completed`, `partial_result_viewed`, `workflow_run_completed`, `workflow_run_cancelled`.
- **Evidence Traceability**: Replaces generic spinner. Visuals blocked pending SCR-06 / SCR-07.

### Screen 4: Personalized Deliverable (`/first-run/result`)
- **Purpose**: Deliver the "wow moment" — a finished business deliverable.
- **Primary Actions**: Copy, Save, Export MD, Share, Refine, Run Again, Reveal Workflow.
- **Analytics Events**: `result_viewed`, `refinement_selected`, `result_refined`, `value_action_completed`, `result_saved`, `result_copied`, `result_exported`, `result_shared`.
- **Evidence Traceability**: Replaces raw chat output. Visuals blocked pending SCR-06.

### Screen 5: Workflow Reveal (`/first-run/workflow`)
- **Purpose**: Connect output to infrastructure post-value. Enable progressive disclosure.
- **Primary Actions**: Select canvas node, toggle Quality Reviewer step, Save workflow.
- **Analytics Events**: `workflow_revealed`, `workflow_customized`.
- **Evidence Traceability**: Replaces blank builder canvas. Visuals blocked pending SCR-04 & SCR-05.
