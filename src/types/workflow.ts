export type WorkflowStepStatus = 'pending' | 'running' | 'completed' | 'failed';

export interface WorkflowStep {
  id: string;
  name: string;
  agentName: string;
  description: string;
  status: WorkflowStepStatus;
  outputPreview?: string;
}

export type WorkflowRunStatus = 'idle' | 'running' | 'completed' | 'cancelled' | 'failed';

export interface PartialFinding {
  id: string;
  stepId: string;
  title: string;
  content: string;
  timestamp: number;
}

export interface WorkflowNode {
  id: string;
  type: 'human_input' | 'agent' | 'evaluator_optimizer' | 'loop' | 'router' | 'info';
  name: string;
  agentRole?: string;
  configSummary?: string;
  x: number;
  y: number;
}

export interface WorkflowEdge {
  id: string;
  source: string;
  target: string;
}

export interface WorkflowDefinition {
  id: string;
  name: string;
  description: string;
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  hasQualityReviewer: boolean;
}
