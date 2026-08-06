import { ExperimentVariant, ExperimentMetric } from '../types/experiment';

export const controlVariant: ExperimentVariant = {
  id: 'control',
  name: 'Control: Workspace-First Onboarding',
  sequence: [
    '1. Sign up & Name Workspace',
    '2. Land on empty Workspace Dashboard',
    '3. Choose Agent vs Workflow',
    '4. Configure System Prompt, LLM, Tools, Knowledge',
    '5. Save & Open Runner',
    '6. Input & Run',
    '7. Receive Result',
  ],
  hypothesis: 'Current baseline onboarding requires full architectural understanding before delivering any value.',
};

export const treatmentVariant: ExperimentVariant = {
  id: 'treatment',
  name: 'Treatment: Outcome-First Onboarding (Golden Path)',
  sequence: [
    '1. Sign up & Choose Business Outcome',
    '2. Provide 1 real input (Company URL)',
    '3. Watch 6-step progressive execution with partial findings',
    '4. Receive personalized Strategy Brief deliverable',
    '5. Apply 1-click refinement',
    '6. Reveal underlying reusable workflow',
    '7. Save or customize',
  ],
  hypothesis: 'Cutting setup friction and delivering immediate deliverable value within 5 minutes increases PFV10 activation by 25–40% relative.',
};

export const experimentMetrics: ExperimentMetric[] = [
  {
    name: 'Personalized First Value Rate within 10 Mins (PFV10)',
    type: 'primary',
    description: 'User completed successful run with own input, viewed result, and performed a value action within 600 seconds.',
    target: '+25% to +40% relative increase',
  },
  {
    name: 'Median Time to First Value (TTFV)',
    type: 'secondary',
    description: 'Median time from workspace creation to first completed value action.',
    target: '< 300 seconds (5 minutes)',
  },
  {
    name: 'Signup-to-Input Submission Rate',
    type: 'secondary',
    description: '% of new signups who submit an input in session 1.',
    target: '> 75%',
  },
  {
    name: 'Day-1 Return Rate',
    type: 'secondary',
    description: '% of activated users who return on Day 1.',
    target: '> 35%',
  },
  {
    name: 'Day-7 Repeat Run Rate',
    type: 'secondary',
    description: '% of activated users who run a 2nd workflow within 7 days.',
    target: '> 25%',
  },
  {
    name: 'Workflow Execution Failure Rate',
    type: 'guardrail',
    description: '% of runs that fail or error out.',
    target: '< 3%',
  },
  {
    name: 'Cost per Activated User',
    type: 'guardrail',
    description: 'Average LLM credit cost incurred per activated user.',
    target: '< $0.80',
  },
];
