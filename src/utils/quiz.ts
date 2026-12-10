import type { Answers, Question } from '../data/questions';
import { formatDuration } from './format';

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

export const initialQuizState: QuizState = { step: 0, answers: {}, times: {} };

export const getVisibleQuestions = (
  questions: readonly Question[],
  answers: Answers,
): Question[] => questions.filter((question) => question.showIf?.(answers) ?? true);

/** Drops answers to questions that are hidden by the current answers. */
export const pruneAnswers = (questions: readonly Question[], answers: Answers): Answers => {
  const visibleIds = new Set(getVisibleQuestions(questions, answers).map(({ id }) => id));

  return Object.fromEntries(Object.entries(answers).filter(([id]) => visibleIds.has(id)));
};

export const addTime = (
  times: QuizState['times'],
  questionId: string,
  elapsed: number,
): QuizState['times'] => ({
  ...times,
  [questionId]: (times[questionId] ?? 0) + Math.max(0, elapsed),
});

export const getTotalTime = (times: QuizState['times']): number =>
  Object.values(times).reduce((total, time) => total + time, 0);

export const getProgress = (step: number, total: number): number =>
  total === 0 ? 100 : Math.round((Math.min(step, total) / total) * 100);

export const reduceQuiz = (
  questions: readonly Question[],
  state: QuizState,
  action: QuizAction,
): QuizState => {
  switch (action.type) {
    case 'answer': {
      const answers = pruneAnswers(questions, { ...state.answers, [action.questionId]: action.value });
      const total = getVisibleQuestions(questions, answers).length;

      return {
        step: Math.min(state.step + 1, total),
        answers,
        times: addTime(state.times, action.questionId, action.elapsed),
      };
    }
    case 'back':
      return {
        ...state,
        step: Math.max(state.step - 1, 0),
        times: addTime(state.times, action.questionId, action.elapsed),
      };
    case 'reset':
      return initialQuizState;
  }
};

export const formatStepLabel = (step: number, total: number): string =>
  step >= total ? 'Done' : `${step + 1} / ${total}`;

export interface QuizView {
  answers: Answers;
  currentQuestion: Question | undefined;
  currentAnswer: string | undefined;
  step: number;
  total: number;
  isComplete: boolean;
  canGoBack: boolean;
  progress: number;
  totalTime: number;
  stepLabel: string;
  totalTimeLabel: string;
}

/** Derives everything the UI needs from the quiz state; clamps a step restored out of range. */
export const getQuizView = (questions: readonly Question[], state: QuizState): QuizView => {
  const visibleQuestions = getVisibleQuestions(questions, state.answers);
  const total = visibleQuestions.length;
  const step = Math.min(state.step, total);
  const currentQuestion = visibleQuestions[step];
  const isComplete = currentQuestion === undefined;

  const totalTime = getTotalTime(state.times);

  return {
    answers: state.answers,
    currentQuestion,
    currentAnswer: currentQuestion ? state.answers[currentQuestion.id] : undefined,
    step,
    total,
    isComplete,
    canGoBack: !isComplete && step > 0,
    progress: getProgress(step, total),
    totalTime,
    stepLabel: formatStepLabel(step, total),
    totalTimeLabel: formatDuration(totalTime),
  };
};

export interface ProfileEntry {
  label: string;
  value: string;
}

/** Answered visible questions as label/value pairs, in questionnaire order. */
export const getProfileSummary = (questions: readonly Question[], answers: Answers): ProfileEntry[] =>
  getVisibleQuestions(questions, answers).flatMap(({ id, label }) => {
    const value = answers[id];
    return value === undefined ? [] : [{ label, value }];
  });

export const getDisplayName = (answers: Answers): string =>
  [answers.firstName, answers.lastName].filter(Boolean).join(' ') || 'Anonymous';
