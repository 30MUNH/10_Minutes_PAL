# Activation Metric: Personalized First Value Rate within 10 Minutes (PFV10)

## Metric Definition

**PFV10** is the percentage of new workspace signups who:
1. Complete a successful multi-agent workflow run (`workflow_run_completed === true`)
2. Use their own real input (`input_source === "user"`, excluding sample data)
3. View the generated deliverable (`result_viewed === true`)
4. Complete at least one value action (`value_action_completed === true`)
5. Perform all 4 steps within 600 seconds (10 minutes) of workspace creation.

$$\text{PFV10} = \frac{\text{New users meeting all 5 conditions}}{\text{Total new workspace creations}} \times 100$$

## Value Actions Defined
- `copy`: Copy deliverable to clipboard
- `save`: Save deliverable to workspace recent items
- `export`: Export deliverable as Markdown file
- `share`: Open share dialog and copy share link
- `refine`: Apply a 1-click refinement
- `run_again`: Rerun workflow with modified input
- `customize_workflow`: Toggle Quality Reviewer step or edit workflow

## Why Vanity Metrics Are Insufficient
- **Signup completed**: Indicates curiosity, not value.
- **Workspace created**: Zero friction step.
- **Agent created / Workflow saved**: Measures configuration effort, not utility.
- **Sample data run**: Measures demo exploration, not personal business activation.
