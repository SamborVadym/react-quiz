import type { Question } from '../types/quiz';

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
