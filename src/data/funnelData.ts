export interface FunnelStage {
  id: string;
  stageName: string;
  userObjective: string;
  requiredAction: string;
  conceptsIntroduced: string[];
  frictionSeverity: 'Low' | 'Medium' | 'High' | 'Critical';
  hypothesizedDropoffPct: string;
  evidenceConfidence: 'High' | 'Medium' | 'Low';
  analyticsNeeded: string;
  proposedRedesignResponse: string;
}

export const currentFunnelStages: FunnelStage[] = [
  {
    id: 'stage_1',
    stageName: '1. Signup & Workspace Creation',
    userObjective: 'Start using PAL to solve a pressing task',
    requiredAction: 'Create account, verify email, name workspace',
    conceptsIntroduced: ['Workspace', 'Team Tier'],
    frictionSeverity: 'Low',
    hypothesizedDropoffPct: '10–15%',
    evidenceConfidence: 'High',
    analyticsNeeded: 'signup_completed, workspace_created',
    proposedRedesignResponse: 'Fast seamless transition directly into outcome selection.',
  },
  {
    id: 'stage_2',
    stageName: '2. Workspace Landing / Empty State',
    userObjective: 'Figure out where to click to get a result',
    requiredAction: 'Distinguish between Agents and Workflows in sidebar',
    conceptsIntroduced: ['Agent Library', 'Workflow Library', 'Credits', 'BYOK', 'Mindie'],
    frictionSeverity: 'Critical',
    hypothesizedDropoffPct: '35–45%',
    evidenceConfidence: 'High',
    analyticsNeeded: 'onboarding_started, empty_state_viewed',
    proposedRedesignResponse: 'Eliminate empty state paralysis. Ask "What should PAL complete for you today?" immediately.',
  },
  {
    id: 'stage_3',
    stageName: '3. Agent / Workflow Configuration',
    userObjective: 'Build a working AI solution',
    requiredAction: 'Configure system prompt, LLM model, temperature, knowledge files, tools',
    conceptsIntroduced: ['System Instructions', 'GPT-4o/Claude 3.5', 'Vector Store', 'Composio', 'Nodes'],
    frictionSeverity: 'Critical',
    hypothesizedDropoffPct: '25–35%',
    evidenceConfidence: 'High',
    analyticsNeeded: 'builder_opened, config_saved',
    proposedRedesignResponse: 'Hide builder configuration before first result. Use pre-built golden-path workflow automatically.',
  },
  {
    id: 'stage_4',
    stageName: '4. First Run Execution',
    userObjective: 'See if the configured AI works',
    requiredAction: 'Provide inputs, press Run, wait for processing',
    conceptsIntroduced: ['Runner', 'Credit Usage', 'Execution Status'],
    frictionSeverity: 'Medium',
    hypothesizedDropoffPct: '15–20%',
    evidenceConfidence: 'Medium',
    analyticsNeeded: 'workflow_run_started, workflow_run_completed',
    proposedRedesignResponse: 'Provide 6-step progressive execution with early partial findings within 6-10 seconds.',
  },
  {
    id: 'stage_5',
    stageName: '5. Value Moment & Deliverable',
    userObjective: 'Get a useful, polished business output',
    requiredAction: 'Evaluate deliverable quality and perform a value action',
    conceptsIntroduced: ['Deliverable', 'Refinement', 'Workflow Canvas'],
    frictionSeverity: 'High',
    hypothesizedDropoffPct: '20–30%',
    evidenceConfidence: 'Medium',
    analyticsNeeded: 'result_viewed, value_action_completed',
    proposedRedesignResponse: 'Deliver a structured 6-section strategy brief. Provide 1-click refinement and reveal workflow post-value.',
  },
];
