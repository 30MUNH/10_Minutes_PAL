import { GeneratedResult } from '../types/result';

export function buildSampleResult(companyName: string, companyDomain: string): GeneratedResult {
  return {
    id: `res_${Date.now()}`,
    companyName,
    companyDomain,
    title: `Competitive Positioning Brief for ${companyName}`,
    currentVersionIndex: 0,
    valueStatement: `PAL turned ${companyDomain} into a 6-step, multi-agent reviewed competitive positioning strategy brief.`,
    versions: [
      {
        versionNumber: 1,
        createdAt: Date.now(),
        sections: [
          {
            id: 'sec_exec',
            title: '1. Executive Summary & Market Context',
            content: `${companyName} (${companyDomain}) is positioned as a modern solution in a high-growth category. Based on automated signal extraction, ${companyName} targets mid-market teams seeking speed, flexibility, and reduced infrastructure overhead. Key market tailwinds favor clear product-led onboarding over heavy sales-led cycles.`,
          },
          {
            id: 'sec_audience',
            title: '2. Target Customer Persona & Pain Points',
            content: `**Primary Persona**: VP of Product / Growth Product Manager\n**Core Pain Points**:\n- High setup complexity before seeing initial value\n- Friction-heavy onboarding causing up to 65% drop-off before first activation\n- Difficulty communicating ROI to internal budget approvers within 14 days of trial start.`,
          },
          {
            id: 'sec_positioning',
            title: '3. Current Positioning vs Category Leader',
            content: `**Current Statement**: "Fast, flexible business intelligence for modern teams."\n**Category Benchmark**: Heavy legacy platforms focus on exhaustive enterprise configuration.\n**Opportunity Gap**: ${companyName} can win by positioning on **Instant Time-to-Value** — delivering actionable deliverables in under 10 minutes rather than weeks of setup.`,
          },
          {
            id: 'sec_diff',
            title: '4. 5 Strategic Differentiation Opportunities',
            content: `1. **Outcome-First Onboarding**: Lead with immediate output generation instead of workspace architecture setup.\n2. **Transparent Usage Metering**: Reassure users with clear credit predictability.\n3. **Multi-Agent Quality Layer**: Emphasize internal AI review steps to guarantee deliverable polish.\n4. **One-Click Stakeholder Sharing**: Make outputs instantly shareable to drive organic team expansion.\n5. **Progressive Infrastructure Reveal**: Show underlying workflow nodes only AFTER the first value moment.`,
          },
          {
            id: 'sec_messaging',
            title: '5. Key Messaging Matrix',
            content: `| Audience Segment | Primary Message | Key Metric / Proof Point |\n| --- | --- | --- |\n| Product Leaders | "Time-to-first-value in 5 minutes" | 68% higher Day-1 activation |\n| Growth Marketers | "Turn 1 input into 6 channels" | 10x faster content pack generation |\n| Enterprise Buyers | "BYOK platform mode with full audit trails" | SOC2 + Zero data retention option |`,
          },
          {
            id: 'sec_actions',
            title: '6. Recommended Next Action Plan',
            content: `- [ ] Implement Outcome-First onboarding flow for new workspace signups\n- [ ] Update homepage hero copy to highlight 10-minute deliverable guarantee\n- [ ] Add one-click export to Markdown / PDF for executive shareability\n- [ ] Launch A/B experiment comparing workspace-first vs outcome-first first-run paths`,
          },
        ],
      },
    ],
  };
}
