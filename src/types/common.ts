/** Answers keyed by question id. */
export type Answers = Readonly<Record<string, string>>;

/** Called with the value the user picked or typed. */
export type AnswerHandler = (value: string) => void;

/** Fields every step-by-step view shares (the profile questionnaire and the test). */
export interface StepView {
  currentAnswer: string | undefined;
  step: number;
  total: number;
  stepLabel: string;
  progress: number;
}

/** Dependencies the stateful hooks take, injectable for tests. */
export interface PersistenceOptions {
  storage?: Storage;
  now?: () => number;
}

export interface RandomOptions {
  /** Source of random numbers (new seeds); injectable for tests. */
  random?: () => number;
}
