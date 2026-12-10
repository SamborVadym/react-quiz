import { initialQuizState, type QuizState } from './quiz';

export const STORAGE_KEY = 'react-quiz:state';

const isRecordOf = <T,>(value: unknown, isItem: (item: unknown) => item is T): value is Record<string, T> =>
  typeof value === 'object' &&
  value !== null &&
  !Array.isArray(value) &&
  Object.values(value).every(isItem);

const isString = (value: unknown): value is string => typeof value === 'string';

const isNonNegativeNumber = (value: unknown): value is number =>
  typeof value === 'number' && Number.isFinite(value) && value >= 0;

export const isQuizState = (value: unknown): value is QuizState => {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const { step, answers, times } = value as Record<string, unknown>;

  return (
    Number.isInteger(step) &&
    isNonNegativeNumber(step) &&
    isRecordOf(answers, isString) &&
    isRecordOf(times, isNonNegativeNumber)
  );
};

export const loadQuizState = (storage: Storage): QuizState => {
  try {
    const raw = storage.getItem(STORAGE_KEY);
    const parsed: unknown = raw === null ? null : JSON.parse(raw);

    return isQuizState(parsed) ? parsed : initialQuizState;
  } catch {
    return initialQuizState;
  }
};

export const saveQuizState = (storage: Storage, state: QuizState): void => {
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage can be full or disabled (e.g. private mode); the quiz still works without it.
  }
};
