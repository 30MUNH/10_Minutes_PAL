import { WorkflowStep, WorkflowDefinition } from '../types/workflow';

export const initialCompetitiveWorkflowSteps: WorkflowStep[] = [
  {
    id: 'step_1',
    name: 'Knowledge Layer Setup',
    agentName: 'Mindie Knowledge Agent',
    description: 'Reading the framework, SOP, and offer page to extract your methodology and brand voice.',
    status: 'pending',
  },
  {
    id: 'step_2',
    name: 'Client Intake Designer',
    agentName: 'Experience Architect Agent',
    description: 'Designing the first questions clients need to answer before the AI can produce useful work.',
    status: 'pending',
  },
  {
    id: 'step_3',
    name: 'Workflow Orchestrator',
    agentName: 'Orchestration Agent',
    description: 'Chaining specialist agents into a repeatable workflow with clear handoffs and outputs.',
    status: 'pending',
  },
  {
    id: 'step_4',
    name: 'Deliverable Builder',
    agentName: 'Client Output Agent',
    description: 'Formatting the final client-facing output so it feels polished, specific, and branded.',
    status: 'pending',
  },
  {
    id: 'step_5',
    name: 'Delivery Layer Packager',
    agentName: 'Publishing Agent',
    description: 'Preparing a shareable link, embed option, and branded portal settings.',
    status: 'pending',
  },
  {
    id: 'step_6',
    name: 'Quality Check',
    agentName: 'Evaluator-Optimizer Node',
    description: 'Reviewing whether the workflow sounds like you and produces a client-ready result.',
    status: 'pending',
  },
];

export const competitiveWorkflowDefinition: WorkflowDefinition = {
  id: 'wf_expertise_delivery',
  name: 'Expertise-to-client workflow',
  description: 'Multi-agent pipeline that turns one methodology source into a branded AI experience clients can use.',
  hasQualityReviewer: true,
  nodes: [
    { id: 'node_input', type: 'human_input', name: 'Client Intake', configSummary: 'Framework URL and client outcome', x: 50, y: 150 },
    { id: 'node_crawler', type: 'agent', name: 'Knowledge Agent', agentRole: 'Methodology Extractor', configSummary: 'Extracts frameworks, SOPs, tone, and rules', x: 220, y: 150 },
    { id: 'node_intel', type: 'agent', name: 'Orchestration Agent', agentRole: 'Workflow Architect', configSummary: 'Builds the multi-agent task chain', x: 410, y: 150 },
    { id: 'node_strategist', type: 'agent', name: 'Client Output Agent', agentRole: 'Delivery Specialist', configSummary: 'Produces the client-facing result', x: 600, y: 150 },
    { id: 'node_evaluator', type: 'evaluator_optimizer', name: 'Quality Check', configSummary: 'Checks voice, usefulness, and client clarity', x: 790, y: 150 },
    { id: 'node_output', type: 'info', name: 'Published AI Tool', configSummary: 'Share link, embed, and branded portal', x: 980, y: 150 },
  ],
  edges: [
    { id: 'e1', source: 'node_input', target: 'node_crawler' },
    { id: 'e2', source: 'node_crawler', target: 'node_intel' },
    { id: 'e3', source: 'node_intel', target: 'node_strategist' },
    { id: 'e4', source: 'node_strategist', target: 'node_evaluator' },
    { id: 'e5', source: 'node_evaluator', target: 'node_output' },
  ],
};
