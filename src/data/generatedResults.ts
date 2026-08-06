import { GeneratedResult } from '../types/result';

export function buildSampleResult(companyName: string, companyDomain: string): GeneratedResult {
  const toolName = `${companyName} Client Strategy Assistant`;

  return {
    id: `res_${Date.now()}`,
    companyName,
    companyDomain,
    title: `${toolName} workflow`,
    currentVersionIndex: 0,
    valueStatement: `Mindie turned ${companyDomain} into a branded multi-agent workflow with knowledge, orchestration, and delivery layers.`,
    versions: [
      {
        versionNumber: 1,
        createdAt: Date.now(),
        sections: [
          {
            id: 'sec_exec',
            title: '1. Branded AI experience',
            content: `**Name**: ${toolName}\n**Purpose**: Help clients apply ${companyName}'s framework without waiting for a live session.\n**Client promise**: Answer a few guided questions and receive a tailored action plan that follows the same method, language, and quality bar used by ${companyName}.`,
          },
          {
            id: 'sec_audience',
            title: '2. Knowledge layer',
            content: `PAL extracted the working knowledge from ${companyDomain} and organized it into reusable source blocks:\n- Core methodology and decision rules\n- Brand voice and response style\n- Client-facing examples and templates\n- Guardrails for advice that should stay inside the framework`,
          },
          {
            id: 'sec_positioning',
            title: '3. Client intake flow',
            content: `The workflow starts with four simple prompts:\n1. What outcome do you want this week?\n2. What context should the AI consider?\n3. What constraints or preferences matter?\n4. Where will you use the final recommendation?\n\nThis keeps setup light while still giving the agents enough context to produce specific work.`,
          },
          {
            id: 'sec_diff',
            title: '4. Multi-agent workflow',
            content: `1. **Intake Agent** turns client answers into structured context.\n2. **Framework Agent** applies ${companyName}'s methodology.\n3. **Output Agent** drafts the client-ready recommendation.\n4. **Quality Check** reviews clarity, specificity, and brand voice.\n5. **Delivery Agent** formats the result for link, embed, or portal delivery.`,
          },
          {
            id: 'sec_messaging',
            title: '5. Delivery layer',
            content: `**Share link**: https://app.mindpal.space/share/${companyName.toLowerCase()}-assistant\n**Embed mode**: Website, course platform, or client hub\n**Portal mode**: Branded AI hub with ${companyName}'s logo, color, and welcome copy\n**Access**: Public link for preview, restricted client access after launch`,
          },
          {
            id: 'sec_actions',
            title: '6. Launch checklist',
            content: `- [ ] Review the AI's answer style against one real client scenario\n- [ ] Toggle the Quality Check node on for public delivery\n- [ ] Add one saved response template from your existing materials\n- [ ] Publish as a shareable link for the first 3 clients\n- [ ] Embed the workflow in your client resource hub after validation`,
          },
        ],
      },
    ],
  };
}
