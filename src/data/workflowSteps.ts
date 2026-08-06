import { WorkflowStep, WorkflowDefinition } from '../types/workflow';

export const initialCompetitiveWorkflowSteps: WorkflowStep[] = [
  {
    id: 'step_1',
    name: 'Website Signal Extractor',
    agentName: 'Site Crawler Agent',
    description: 'Scanning target website for product capabilities, pricing tiers, and value propositions.',
    status: 'pending',
  },
  {
    id: 'step_2',
    name: 'Target Audience Profiler',
    agentName: 'Audience Research Agent',
    description: 'Analyzing target customer segments, pain points, and buyer personas.',
    status: 'pending',
  },
  {
    id: 'step_3',
    name: 'Competitor Intelligence Agent',
    agentName: 'Market Intel Agent',
    description: 'Gathering positioning statements, pricing models, and feature matrices from key competitors.',
    status: 'pending',
  },
  {
    id: 'step_4',
    name: 'Differentiation Analyst',
    agentName: 'Strategy Agent',
    description: 'Identifying strategic gaps, underserved niches, and unique value hooks.',
    status: 'pending',
  },
  {
    id: 'step_5',
    name: 'Messaging Matrix Generator',
    agentName: 'Copywriting Agent',
    description: 'Crafting headline variations, value propositions, and positioning frameworks.',
    status: 'pending',
  },
  {
    id: 'step_6',
    name: 'Strategic Quality Reviewer',
    agentName: 'Evaluator-Optimizer Node',
    description: 'Reviewing strategic alignment, clarity, and actionability of the final brief.',
    status: 'pending',
  },
];

export const competitiveWorkflowDefinition: WorkflowDefinition = {
  id: 'wf_competitive_positioning',
  name: 'Competitive Positioning Strategy Workflow',
  description: 'Multi-agent pipeline that transforms one URL into a reviewed competitive positioning brief.',
  hasQualityReviewer: true,
  nodes: [
    { id: 'node_input', type: 'human_input', name: 'Human Input', configSummary: 'Company URL & Competitor URL', x: 50, y: 150 },
    { id: 'node_crawler', type: 'agent', name: 'Website Research Agent', agentRole: 'Crawler & Signal Extractor', configSummary: 'Extracts product features & claims', x: 220, y: 150 },
    { id: 'node_intel', type: 'agent', name: 'Competitor Intel Agent', agentRole: 'Market Intelligence', configSummary: 'Scans competitor landscape', x: 410, y: 150 },
    { id: 'node_strategist', type: 'agent', name: 'Positioning Strategist', agentRole: 'Senior Strategist', configSummary: 'Synthesizes differentiation matrix', x: 600, y: 150 },
    { id: 'node_evaluator', type: 'evaluator_optimizer', name: 'Quality Reviewer', configSummary: 'Verifies strategic rigor & clarity', x: 790, y: 150 },
    { id: 'node_output', type: 'info', name: 'Final Positioning Brief', configSummary: 'Formatted Markdown Deliverable', x: 980, y: 150 },
  ],
  edges: [
    { id: 'e1', source: 'node_input', target: 'node_crawler' },
    { id: 'e2', source: 'node_crawler', target: 'node_intel' },
    { id: 'e3', source: 'node_intel', target: 'node_strategist' },
    { id: 'e4', source: 'node_strategist', target: 'node_evaluator' },
    { id: 'e5', source: 'node_evaluator', target: 'node_output' },
  ],
};
