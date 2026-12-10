import type { Question } from '../../src/data/questions';

/** Health questionnaire used as a stable fixture for questionnaire logic tests. */
export const healthQuestions: readonly Question[] = [
  {
    id: 'sex',
    type: 'choice',
    title: 'What is your sex assigned at birth?',
    label: 'Sex',
    hint: 'Choose one option.',
    options: ['Male', 'Female'],
  },
  {
    id: 'pregnancy',
    type: 'single-variant',
    title: 'Are you currently pregnant or breastfeeding?',
    label: 'Pregnant or breastfeeding',
    options: ['Yes', 'No'],
    showIf: (answers) => answers.sex === 'Female',
  },
  {
    id: 'allergies',
    type: 'text',
    title: 'Do you have any known allergies?',
    label: 'Allergies',
    placeholder: 'e.g. penicillin, peanuts or "none"',
  },
];
