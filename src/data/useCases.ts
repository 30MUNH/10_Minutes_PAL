import { OnboardingUseCase } from '../types/onboarding';

export const useCases: OnboardingUseCase[] = [
  {
    id: 'competitive_research',
    title: 'Research my market or competitors',
    subtitle: 'Recommended Golden Path',
    description: 'Provide a company URL to get a comprehensive 6-step competitive positioning brief, target audience profile, differentiation opportunities, and recommended messaging.',
    inputs: [
      { name: 'companyUrl', label: 'Company or Product URL', placeholder: 'https://example.com', required: true },
      { name: 'competitorUrl', label: 'Competitor URL (Optional)', placeholder: 'https://competitor.com', required: false },
    ],
    expectedOutputs: [
      'Executive Summary & Target Customer Profile',
      'Current Positioning & Value Proposition Analysis',
      'Competitor Category Mapping',
      '5 Strategic Differentiation Opportunities',
      'Recommended Key Messaging Matrix',
    ],
    recommended: true,
  },
  {
    id: 'content_pack',
    title: 'Turn existing content into a content pack',
    subtitle: 'Multi-Channel Repurposing',
    description: 'Transform a article, webpage, transcript, or document into ready-to-post LinkedIn posts, newsletters, short-form video scripts, and CTA variations.',
    inputs: [
      { name: 'contentSource', label: 'Article or Document URL / Text', placeholder: 'Paste text or URL...', required: true },
    ],
    expectedOutputs: [
      '3 LinkedIn Thought Leadership Posts',
      '1 Email Newsletter Draft',
      '5 Short-Form Video Hook Options',
      'Primary & Secondary Call-to-Action Variations',
    ],
    recommended: false,
  },
  {
    id: 'expertise_deliverable',
    title: 'Turn my expertise into a repeatable client deliverable',
    subtitle: 'SOP & Framework Automation',
    description: 'Convert your methodology, SOP, or notes into a structured, client-ready deliverable with automated quality assurance steps.',
    inputs: [
      { name: 'frameworkNotes', label: 'Methodology / SOP / Notes', placeholder: 'Describe your framework or process...', required: true },
    ],
    expectedOutputs: [
      'Client-Facing Strategy Template',
      'Automated Quality-Review Checkpoints',
      'Reusable 4-Agent Workflow Spec',
    ],
    recommended: false,
  },
];
