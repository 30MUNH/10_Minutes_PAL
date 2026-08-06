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
    id: 'acme_cloud',
    name: 'AcmeCloud',
    url: 'https://acmecloud.io',
    competitorUrl: 'https://datacore.com',
    goal: 'Improve positioning against enterprise legacy vendors',
    description: 'B2B SaaS cloud management platform for mid-market devops teams.',
  },
  {
    id: 'pulse_analytics',
    name: 'PulseAnalytics',
    url: 'https://pulseanalytics.app',
    competitorUrl: 'https://mixpanel.com',
    goal: 'Find content opportunities and messaging gaps',
    description: 'Privacy-first product analytics platform for indie hackers and SMBs.',
  },
  {
    id: 'talent_flow',
    name: 'TalentFlow AI',
    url: 'https://talentflow.ai',
    competitorUrl: 'https://greenhouse.io',
    goal: 'Prepare for high-stakes enterprise sales conversations',
    description: 'AI-driven recruiter workflow automation tool.',
  },
];
