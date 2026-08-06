export interface ResultSection {
  id: string;
  title: string;
  content: string;
}

export type RefinementType = 
  | 'more_executive'
  | 'more_evidence'
  | 'more_concise'
  | 'more_actionable'
  | 'focus_differentiation'
  | 'focus_acquisition';

export interface ResultVersion {
  versionNumber: number;
  refinementType?: RefinementType;
  refinementLabel?: string;
  createdAt: number;
  sections: ResultSection[];
}

export interface GeneratedResult {
  id: string;
  companyName: string;
  companyDomain: string;
  title: string;
  currentVersionIndex: number;
  versions: ResultVersion[];
  valueStatement: string;
}

export type ValueActionType = 
  | 'copy'
  | 'save'
  | 'export'
  | 'share'
  | 'refine'
  | 'run_again'
  | 'customize_workflow';

export interface ValueAction {
  type: ValueActionType;
  timestamp: number;
  details?: Record<string, unknown>;
}
