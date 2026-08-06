export interface SampleCompany {
  id: string;
  name: string;
  url: string;
  competitorUrl: string;
  goal: string;
  description: string;
}

export const sampleCompanies: SampleCompany[] = [
  {
    id: 'video_brand_academy',
    name: 'Video Brand Academy',
    url: 'https://videobrandacademy.com',
    competitorUrl: 'YouTube creators who need a weekly content plan',
    goal: 'Turn a creator coaching framework into a client-facing AI planning workflow',
    description: 'Education business helping creators plan, package, and publish video content.',
  },
  {
    id: 'growth_ops_studio',
    name: 'Growth Ops Studio',
    url: 'https://growthops.studio',
    competitorUrl: 'B2B founders who need a launch checklist',
    goal: 'Package a launch SOP into a guided AI workflow',
    description: 'Consulting studio with repeatable go-to-market operating systems.',
  },
  {
    id: 'fitness_method',
    name: 'Fit Method Lab',
    url: 'https://fitmethodlab.com',
    competitorUrl: 'Wellness coaches who need scalable client support',
    goal: 'Convert a coaching methodology into a branded AI assistant',
    description: 'Fitness coaching business with templates, checklists, and client Q&A.',
  },
];
