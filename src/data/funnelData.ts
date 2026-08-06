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
    userObjective: 'Turn expertise into an AI product clients can use',
    requiredAction: 'Create account, verify email, name workspace',
    conceptsIntroduced: ['Workspace', 'Team Tier'],
    frictionSeverity: 'Low',
    hypothesizedDropoffPct: '10–15%',
    evidenceConfidence: 'High',
    analyticsNeeded: 'signup_completed, workspace_created',
    proposedRedesignResponse: 'Fast transition directly into Mindie asking what expertise to package.',
  },
  {
    id: 'stage_2',
    stageName: '2. Workspace Landing / Empty State',
    userObjective: 'Know whether to build an agent, workflow, or client AI tool',
    requiredAction: 'Distinguish between Agents and Workflows in sidebar',
    conceptsIntroduced: ['Agent Library', 'Workflow Library', 'Credits', 'BYOK', 'Mindie'],
    frictionSeverity: 'Critical',
    hypothesizedDropoffPct: '35–45%',
    evidenceConfidence: 'High',
    analyticsNeeded: 'onboarding_started, empty_state_viewed',
    proposedRedesignResponse: 'Eliminate empty state paralysis. Ask "What should Mindie build from your expertise today?" immediately.',
  },
  {
    id: 'stage_3',
    stageName: '3. Agent / Workflow Configuration',
    userObjective: 'Build a branded AI workflow from their own knowledge',
    requiredAction: 'Configure system prompt, LLM model, temperature, knowledge files, tools, delivery settings',
    conceptsIntroduced: ['System Instructions', 'GPT-4o/Claude 3.5', 'Vector Store', 'Composio', 'Nodes'],
    frictionSeverity: 'Critical',
    hypothesizedDropoffPct: '25–35%',
    evidenceConfidence: 'High',
    analyticsNeeded: 'builder_opened, config_saved',
    proposedRedesignResponse: 'Hide builder configuration before first result. Use Mindie to create the first workflow automatically.',
  },
  {
    id: 'stage_4',
    stageName: '4. First Run Execution',
    userObjective: 'See whether PAL can turn their expertise into a usable client experience',
    requiredAction: 'Provide inputs, press Run, wait for processing',
    conceptsIntroduced: ['Runner', 'Credit Usage', 'Execution Status'],
    frictionSeverity: 'Medium',
    hypothesizedDropoffPct: '15–20%',
    evidenceConfidence: 'Medium',
    analyticsNeeded: 'workflow_run_started, workflow_run_completed',
    proposedRedesignResponse: 'Show Knowledge, Orchestration, Delivery, and Quality Check progress within seconds.',
  },
  {
    id: 'stage_5',
    stageName: '5. Value Moment & Deliverable',
    userObjective: 'Get a branded AI workflow they can save, share, or publish',
    requiredAction: 'Evaluate deliverable quality and perform a value action',
    conceptsIntroduced: ['AI Tool', 'Refinement', 'Workflow Canvas', 'Publish Link'],
    frictionSeverity: 'High',
    hypothesizedDropoffPct: '20–30%',
    evidenceConfidence: 'Medium',
    analyticsNeeded: 'result_viewed, value_action_completed',
    proposedRedesignResponse: 'Deliver a client-facing AI workflow summary. Provide 1-click tuning and reveal the canvas post-value.',
  },
];
