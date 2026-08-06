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
    label: 'More like my brand',
    description: 'Tune the client-facing language toward the expert voice and brand rules.',
    modifiedSectionIds: ['sec_exec', 'sec_positioning', 'sec_actions'],
  },
  {
    type: 'more_evidence',
    label: 'Add source grounding',
    description: 'Make knowledge sources, examples, and framework references more explicit.',
    modifiedSectionIds: ['sec_audience', 'sec_diff', 'sec_messaging'],
  },
  {
    type: 'more_concise',
    label: 'Shorter client output',
    description: 'Condense the output so clients can act on it quickly.',
    modifiedSectionIds: ['sec_exec', 'sec_audience', 'sec_diff'],
  },
  {
    type: 'more_actionable',
    label: 'More guided',
    description: 'Add clearer intake prompts, checkpoints, and next actions.',
    modifiedSectionIds: ['sec_actions', 'sec_messaging'],
  },
  {
    type: 'focus_differentiation',
    label: 'Improve workflow logic',
    description: 'Tighten the handoff between agents and the quality-review step.',
    modifiedSectionIds: ['sec_positioning', 'sec_diff'],
  },
  {
    type: 'focus_acquisition',
    label: 'Prepare to publish',
    description: 'Tailor the workflow toward share link, embed, and branded portal delivery.',
    modifiedSectionIds: ['sec_audience', 'sec_messaging', 'sec_actions'],
  },
];
