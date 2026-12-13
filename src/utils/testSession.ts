import type { Answers } from '../types/common';
import type { FlowStage } from '../types/flow';
import type { Attempt } from '../types/history';
import type {
  TestAction,
  TestDefinition,
  TestQuestion,
  TestResult,
  TestState,
  TestStatus,
  TestView,
} from '../types/testSession';
import { formatDuration } from './format';
import { createRandom, shuffle } from './random';
import { isNonNegativeInteger, isNonNegativeNumber, isRecordOf, isString } from './storage';

export const initialTestState: TestState = {
  status: 'idle',
  startedAt: null,
  finishedAt: null,
  timedOut: false,
  step: 0,
  answers: {},
  seed: 0,
};

export const TIME_WARNING_MS = 60_000;

export const getDeadline = (test: TestDefinition, state: TestState): number | null =>
  state.status === 'running' && state.startedAt !== null ? state.startedAt + test.timeLimitMs : null;

export const getRemainingMs = (deadline: number, now: number): number => Math.max(0, deadline - now);

/**
 * Time to show on the clock: the full limit while there is no deadline, and never more than the limit
 * (a stale tick right after a restart can briefly report more).
 */
export const getDisplayRemainingMs = (remainingMs: number | null, timeLimitMs: number): number =>
  Math.min(remainingMs ?? timeLimitMs, timeLimitMs);

/** Finishes the test; if the deadline has passed, it is recorded as timed out at the deadline. */
const finish = (test: TestDefinition, state: TestState, now: number): TestState => {
  const deadline = getDeadline(test, state);

  if (deadline === null) {
    return state;
  }

  const timedOut = now >= deadline;

  return { ...state, status: 'finished', finishedAt: timedOut ? deadline : now, timedOut };
};

/** Picks this attempt's questions from the pool and shuffles their options, deterministically by seed. */
export const buildQuestionSet = (test: TestDefinition, seed: number): TestQuestion[] => {
  const random = createRandom(seed);

  return shuffle(test.questions, random)
    .slice(0, test.questionsPerAttempt)
    .map((question) => ({ ...question, options: shuffle(question.options, random) }));
};

const startAttempt = (now: number, seed: number): TestState => ({
  ...initialTestState,
  status: 'running',
  startedAt: now,
  seed,
});

export const reduceTest = (test: TestDefinition, state: TestState, action: TestAction): TestState => {
  if (action.type === 'reset') {
    return initialTestState;
  }

  if (action.type === 'start') {
    return state.status === 'running' ? state : startAttempt(action.now, action.seed);
  }

  if (action.type === 'retry') {
    return state.status === 'finished' ? startAttempt(action.now, state.seed) : state;
  }

  if (state.status !== 'running') {
    return state;
  }

  const deadline = getDeadline(test, state);

  // The countdown tick can run late (background tabs, a sleeping laptop), so an action that
  // arrives after the deadline finishes the test instead of changing the answers.
  if (deadline !== null && action.now >= deadline) {
    return finish(test, state, action.now);
  }

  const lastStep = Math.min(test.questionsPerAttempt, test.questions.length) - 1;

  switch (action.type) {
    case 'select':
      return { ...state, answers: { ...state.answers, [action.questionId]: action.value } };
    case 'next':
      return { ...state, step: Math.min(state.step + 1, lastStep) };
    case 'back':
      return { ...state, step: Math.max(state.step - 1, 0) };
    case 'finish':
      return finish(test, state, action.now);
  }
};

export const gradeTest = (
  questions: readonly TestQuestion[],
  answers: Answers,
): TestResult => {
  const items = questions.map(({ id, title, correct }) => {
    const answer = answers[id];
    return { id, title, answer, correct, isCorrect: answer === correct };
  });
  const correct = items.filter((item) => item.isCorrect).length;
  const total = items.length;

  return {
    total,
    correct,
    incorrect: total - correct,
    unanswered: items.filter((item) => item.answer === undefined).length,
    percent: total === 0 ? 0 : Math.round((correct / total) * 100),
    items,
  };
};

/** Formats milliseconds as a "mm:ss" countdown, rounding up so 0:00 means time is really over. */
export const formatCountdown = (ms: number): string => {
  const totalSeconds = Math.ceil(Math.max(0, ms) / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
};

export const getTimeSpentLabel = (state: TestState): string =>
  state.startedAt !== null && state.finishedAt !== null
    ? formatDuration(state.finishedAt - state.startedAt)
    : formatDuration(0);

export const getTestView = (questions: readonly TestQuestion[], state: TestState): TestView => {
  const total = questions.length;
  const step = Math.min(state.step, Math.max(total - 1, 0));
  const currentQuestion = questions[step];
  const answeredCount = questions.filter(({ id }) => state.answers[id] !== undefined).length;

  const currentAnswer = currentQuestion ? state.answers[currentQuestion.id] : undefined;

  return {
    currentQuestion,
    currentAnswer,
    step,
    total,
    stepLabel: `${step + 1} / ${total}`,
    progress: total === 0 ? 0 : Math.round((answeredCount / total) * 100),
    answeredCount,
    answeredLabel: `Answered ${answeredCount} of ${total}`,
    hintLabel: currentAnswer === undefined ? 'Choose an answer to continue' : `Answered ${answeredCount} of ${total}`,
    isFirst: step === 0,
    isLast: step >= total - 1,
    canProceed: currentAnswer !== undefined,
  };
};

const isNullableTimestamp = (value: unknown): value is number | null =>
  value === null || isNonNegativeNumber(value);

export const isTestState = (value: unknown): value is TestState => {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const { status, startedAt, finishedAt, timedOut, step, answers, seed } = value as Record<string, unknown>;

  return (
    (status === 'idle' || status === 'running' || status === 'finished') &&
    isNullableTimestamp(startedAt) &&
    isNullableTimestamp(finishedAt) &&
    typeof timedOut === 'boolean' &&
    isNonNegativeInteger(step) &&
    isRecordOf(answers, isString) &&
    isNonNegativeInteger(seed) &&
    (status === 'idle' || startedAt !== null) &&
    (status !== 'finished' || finishedAt !== null)
  );
};

export const getFlowStage = (isProfileComplete: boolean, status: TestStatus): FlowStage => {
  if (status === 'running') {
    return 'test';
  }
  if (status === 'finished') {
    return 'results';
  }
  return isProfileComplete ? 'intro' : 'profile';
};

export const createAttempt = (name: string, state: TestState, result: TestResult): Attempt | null =>
  state.status === 'finished' && state.startedAt !== null && state.finishedAt !== null
    ? {
        id: state.startedAt,
        seed: state.seed,
        name,
        correct: result.correct,
        total: result.total,
        percent: result.percent,
        timeSpentMs: state.finishedAt - state.startedAt,
        finishedAt: state.finishedAt,
        timedOut: state.timedOut,
      }
    : null;
