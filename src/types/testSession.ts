import type { Answers, PersistenceOptions, RandomOptions, StepView } from './common';

export interface TestQuestion {
  id: string;
  title: string;
  options: readonly string[];
  correct: string;
}

export interface TestDefinition {
  title: string;
  /** Time for the whole test; when it runs out the test finishes automatically. */
  timeLimitMs: number;
  /** How many questions each attempt picks at random from the pool. */
  questionsPerAttempt: number;
  /** Pool of questions; options are shuffled for every attempt. */
  questions: readonly TestQuestion[];
}

export type TestStatus = 'idle' | 'running' | 'finished';

export interface TestState {
  status: TestStatus;
  startedAt: number | null;
  finishedAt: number | null;
  timedOut: boolean;
  step: number;
  answers: Answers;
  /** Picks and orders the questions of this attempt; the same seed gives the same questions. */
  seed: number;
}

export type TestAction =
  | { type: 'start'; now: number; seed: number }
  | { type: 'retry'; now: number }
  | { type: 'select'; questionId: string; value: string; now: number }
  | { type: 'next'; now: number }
  | { type: 'back'; now: number }
  | { type: 'finish'; now: number }
  | { type: 'reset' };

export interface TestResultItem {
  id: string;
  title: string;
  answer: string | undefined;
  correct: string;
  isCorrect: boolean;
}

export interface TestResult {
  total: number;
  correct: number;
  incorrect: number;
  unanswered: number;
  percent: number;
  items: TestResultItem[];
}

export interface TestView extends StepView {
  currentQuestion: TestQuestion | undefined;
  answeredCount: number;
  answeredLabel: string;
  /** Short status next to the navigation buttons. */
  hintLabel: string;
  isFirst: boolean;
  isLast: boolean;
  /** Next/Finish are allowed only after the current question is answered. */
  canProceed: boolean;
}

/** Texts shown at the top of the results, so the component only renders them. */
export interface ResultSummary {
  score: string;
  percent: string;
  breakdown: string;
  setLabel: string;
  timeLabel: string;
  timedOut: boolean;
}

export interface UseTestOptions extends PersistenceOptions, RandomOptions {
  test?: TestDefinition;
}
