import { RefinementType } from '../types/result';

export interface RefinementOption {
  type: RefinementType;
  label: string;
  description: string;
  modifiedSectionIds: string[];
}

export const refinementOptions: RefinementOption[] = [
  {
    type: 'more_executive',
    label: 'More Executive',
    description: 'Elevate tone for C-level readers, emphasize ROI, strategic alignment, and high-level decisions.',
    modifiedSectionIds: ['sec_exec', 'sec_positioning', 'sec_actions'],
  },
  {
    type: 'more_evidence',
    label: 'More Evidence-Driven',
    description: 'Add quantitative metrics, benchmark data points, and explicit signal citations.',
    modifiedSectionIds: ['sec_audience', 'sec_diff', 'sec_messaging'],
  },
  {
    type: 'more_concise',
    label: 'More Concise',
    description: 'Condense into high-density bullet points and executive summary cards.',
    modifiedSectionIds: ['sec_exec', 'sec_audience', 'sec_diff'],
  },
  {
    type: 'more_actionable',
    label: 'More Actionable',
    description: 'Focus heavily on step-by-step implementation roadmaps, timelines, and owners.',
    modifiedSectionIds: ['sec_actions', 'sec_messaging'],
  },
  {
    type: 'focus_differentiation',
    label: 'Focus on Differentiation',
    description: 'Deepen the competitive gap analysis and unfair advantage strategies.',
    modifiedSectionIds: ['sec_positioning', 'sec_diff'],
  },
  {
    type: 'focus_acquisition',
    label: 'Focus on Customer Acquisition',
    description: 'Tailor insights toward conversion rate optimization, funnel velocity, and trial activation.',
    modifiedSectionIds: ['sec_audience', 'sec_messaging', 'sec_actions'],
  },
];
