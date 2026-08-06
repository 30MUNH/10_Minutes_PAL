import { OnboardingUseCase } from '../types/onboarding';

export const useCases: OnboardingUseCase[] = [
  {
    id: 'competitive_research',
    title: 'Turn my expertise into a client-facing AI workflow',
    subtitle: 'Recommended PAL path',
    description: 'Give PAL a framework, SOP, course page, or methodology URL. Mindie turns it into a branded multi-agent workflow your clients can use.',
    inputs: [
      { name: 'companyUrl', label: 'Framework, SOP, or offer URL', placeholder: 'https://your-site.com/framework', required: true },
      { name: 'competitorUrl', label: 'Client outcome or audience (Optional)', placeholder: 'Course creators who need a weekly content plan', required: false },
    ],
    expectedOutputs: [
      'Knowledge base extracted from your methodology',
      'Branded client intake flow',
      'Multi-agent workflow with review step',
      'Shareable AI tool link',
      'Recommended launch checklist',
    ],
    recommended: true,
  },
  {
    id: 'content_pack',
    title: 'Build an AI agent from my knowledge',
    subtitle: 'Knowledge layer',
    description: 'Upload or paste source material and create an agent that answers in your voice with your frameworks.',
    inputs: [
      { name: 'contentSource', label: 'Article or Document URL / Text', placeholder: 'Paste text or URL...', required: true },
    ],
    expectedOutputs: [
      'Agent instructions',
      'Knowledge sources',
      'Response template',
      'Brand voice rules',
    ],
    recommended: false,
  },
  {
    id: 'expertise_deliverable',
    title: 'Publish a branded AI portal',
    subtitle: 'Delivery layer',
    description: 'Package an agent or workflow as a shareable link, embed, or branded portal for clients.',
    inputs: [
      { name: 'frameworkNotes', label: 'Methodology / SOP / Notes', placeholder: 'Describe your framework or process...', required: true },
    ],
    expectedOutputs: [
      'Shareable client link',
      'Embed-ready AI experience',
      'Branding and access settings',
    ],
    recommended: false,
  },
];
