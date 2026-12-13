import type { QuizState } from '../types/quiz';
import { initialQuizState } from './quiz';

export const STORAGE_KEY = 'react-quiz:state';
export const TEST_STORAGE_KEY = 'react-quiz:test';

export const isRecordOf = <T,>(
  value: unknown,
  isItem: (item: unknown) => item is T,
): value is Record<string, T> =>
  typeof value === 'object' &&
  value !== null &&
  !Array.isArray(value) &&
  Object.values(value).every(isItem);

export const isString = (value: unknown): value is string => typeof value === 'string';

export const isNonNegativeNumber = (value: unknown): value is number =>
  typeof value === 'number' && Number.isFinite(value) && value >= 0;

export const isNonNegativeInteger = (value: unknown): value is number =>
  Number.isInteger(value) && isNonNegativeNumber(value);

export const isQuizState = (value: unknown): value is QuizState => {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const { step, answers, times } = value as Record<string, unknown>;

  return (
    isNonNegativeInteger(step) &&
    isRecordOf(answers, isString) &&
    isRecordOf(times, isNonNegativeNumber)
  );
};

/** A Storage that lives only in memory; used when the browser blocks sessionStorage. */
export const createMemoryStorage = (): Storage => {
  const items = new Map<string, string>();

  return {
    get length() {
      return items.size;
    },
    clear: () => items.clear(),
    getItem: (key) => items.get(key) ?? null,
    key: (index) => [...items.keys()][index] ?? null,
    removeItem: (key) => {
      items.delete(key);
    },
    setItem: (key, value) => {
      items.set(key, String(value));
    },
  };
};

const memoryFallback = createMemoryStorage();

/**
 * The tab's sessionStorage. Some browsers (blocked site data, some private modes) throw when
 * `sessionStorage` is even read, which would crash the whole app, so fall back to memory.
 */
export const getSessionStorage = (): Storage => {
  try {
    return window.sessionStorage;
  } catch {
    return memoryFallback;
  }
};

/** Reads and validates JSON from storage, falling back when it is missing, broken or invalid. */
export const loadFromStorage = <T,>(
  storage: Storage,
  key: string,
  isValid: (value: unknown) => value is T,
  fallback: T,
): T => {
  try {
    const raw = storage.getItem(key);
    const parsed: unknown = raw === null ? null : JSON.parse(raw);

    return isValid(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
};

export const saveToStorage = (storage: Storage, key: string, value: unknown): void => {
  try {
    storage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage can be full or disabled (e.g. private mode); the app still works without it.
  }
};

export const loadQuizState = (storage: Storage): QuizState =>
  loadFromStorage(storage, STORAGE_KEY, isQuizState, initialQuizState);

export const saveQuizState = (storage: Storage, state: QuizState): void => {
  saveToStorage(storage, STORAGE_KEY, state);
};
