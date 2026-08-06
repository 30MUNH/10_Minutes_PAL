export type BusinessGoal = 
  | 'positioning'
  | 'content_opportunities'
  | 'sales_prep'
  | 'new_market';

export interface OnboardingUseCase {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  inputs: {
    name: string;
    label: string;
    placeholder: string;
    required: boolean;
  }[];
  expectedOutputs: string[];
  recommended?: boolean;
}

export interface OnboardingInput {
  companyUrl: string;
  competitorUrl?: string;
  businessGoal?: BusinessGoal;
  isSampleData?: boolean;
}
