import type { Answers, PersistenceOptions, StepView } from './common';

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

export interface QuizState {
  /** Index into the visible questions; equal to their count once the quiz is complete. */
  step: number;
  answers: Answers;
  /** Milliseconds spent on each question, keyed by question id. */
  times: Readonly<Record<string, number>>;
}

export type QuizAction =
  | { type: 'answer'; questionId: string; value: string; elapsed: number }
  | { type: 'back'; questionId: string; elapsed: number }
  | { type: 'reset' };

export interface QuizView extends StepView {
  answers: Answers;
  currentQuestion: Question | undefined;
  isComplete: boolean;
  canGoBack: boolean;
  totalTime: number;
  totalTimeLabel: string;
}

export interface ProfileEntry {
  label: string;
  value: string;
}

export interface UseQuizOptions extends PersistenceOptions {
  questions?: readonly Question[];
}
