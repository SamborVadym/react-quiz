export type Answers = Readonly<Record<string, string>>;

interface BaseQuestion {
  id: string;
  title: string;
  hint?: string;
  /** When present, the question is shown only if this returns true for the current answers. */
  showIf?: (answers: Answers) => boolean;
}

export interface ChoiceQuestion extends BaseQuestion {
  type: 'choice';
  options: readonly string[];
}

export interface SingleVariantQuestion extends BaseQuestion {
  type: 'single-variant';
  options: readonly string[];
}

export interface TextQuestion extends BaseQuestion {
  type: 'text';
  placeholder?: string;
}

export type Question = ChoiceQuestion | SingleVariantQuestion | TextQuestion;

export const questions: readonly Question[] = [
  {
    id: 'sex',
    type: 'choice',
    title: 'What is your sex assigned at birth?',
    hint: 'Choose one option.',
    options: ['Male', 'Female'],
  },
  {
    id: 'pregnancy',
    type: 'single-variant',
    title: 'Are you currently pregnant or breastfeeding?',
    options: ['Yes', 'No'],
    showIf: (answers) => answers.sex === 'Female',
  },
  {
    id: 'allergies',
    type: 'text',
    title: 'Do you have any known allergies?',
    placeholder: 'e.g. penicillin, peanuts or "none"',
  },
];
