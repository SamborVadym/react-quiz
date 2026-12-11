export type Answers = Readonly<Record<string, string>>;

interface BaseQuestion {
  id: string;
  title: string;
  /** Short name used in the results summary. */
  label: string;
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
  /** Longest answer the input accepts. */
  maxLength?: number;
}

export type Question = ChoiceQuestion | SingleVariantQuestion | TextQuestion;

export const questions: readonly Question[] = [
  {
    id: 'firstName',
    type: 'text',
    title: 'What is your first name?',
    label: 'First name',
    placeholder: 'e.g. Olena',
    maxLength: 50,
  },
  {
    id: 'lastName',
    type: 'text',
    title: 'What is your last name?',
    label: 'Last name',
    placeholder: 'e.g. Kovalenko',
    maxLength: 50,
  },
  {
    id: 'ageGroup',
    type: 'single-variant',
    title: 'How old are you?',
    label: 'Age',
    options: ['Under 18', '18–30', '31–50', 'Over 50'],
  },
  {
    id: 'isStudent',
    type: 'choice',
    title: 'Are you a student?',
    label: 'Student',
    options: ['Yes', 'No'],
  },
  {
    id: 'studyField',
    type: 'text',
    title: 'What do you study?',
    label: 'Field of study',
    placeholder: 'e.g. Computer science',
    maxLength: 100,
    showIf: (answers) => answers.isStudent === 'Yes',
  },
];
