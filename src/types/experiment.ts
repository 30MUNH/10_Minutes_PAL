export interface ExperimentVariant {
  id: 'control' | 'treatment';
  name: string;
  sequence: string[];
  hypothesis: string;
}

export interface ExperimentMetric {
  name: string;
  type: 'primary' | 'secondary' | 'guardrail';
  description: string;
  target?: string;
}

export type RiskSeverity = 'Low' | 'Medium' | 'High' | 'Critical';

export interface ProductRisk {
  id: string;
  title: string;
  probability: RiskSeverity;
  impact: RiskSeverity;
  earlyWarningSignal: string;
  mitigation: string;
  owner: string;
}
