import type { Attempt, AttemptRow } from '../types/history';
import { formatDuration } from './format';
import { formatSeed } from './random';
import { isNonNegativeInteger, isNonNegativeNumber, isString } from './storage';

export const HISTORY_STORAGE_KEY = 'react-quiz:attempts';
export const MAX_ATTEMPTS = 50;

export const isAttempt = (value: unknown): value is Attempt => {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const { id, seed, name, correct, total, percent, timeSpentMs, finishedAt, timedOut } = value as Record<
    string,
    unknown
  >;

  return (
    isNonNegativeNumber(id) &&
    (seed === undefined || isNonNegativeInteger(seed)) &&
    isString(name) &&
    isNonNegativeInteger(correct) &&
    isNonNegativeInteger(total) &&
    isNonNegativeNumber(percent) &&
    isNonNegativeNumber(timeSpentMs) &&
    isNonNegativeNumber(finishedAt) &&
    typeof timedOut === 'boolean'
  );
};

export const isAttemptList = (value: unknown): value is Attempt[] =>
  Array.isArray(value) && value.every(isAttempt);

/** Best score first; for equal scores the faster attempt wins, then the earlier one. */
export const sortAttempts = (attempts: readonly Attempt[]): Attempt[] =>
  [...attempts].sort(
    (a, b) => b.percent - a.percent || a.timeSpentMs - b.timeSpentMs || a.finishedAt - b.finishedAt,
  );

/** Adds an attempt once (by id) and keeps only the most recent attempts. */
export const addAttempt = (attempts: readonly Attempt[], attempt: Attempt): Attempt[] =>
  attempts.some(({ id }) => id === attempt.id)
    ? [...attempts]
    : [...attempts, attempt].sort((a, b) => b.finishedAt - a.finishedAt).slice(0, MAX_ATTEMPTS);

export const formatAttemptDate = (timestamp: number, locale?: string): string =>
  new Date(timestamp).toLocaleString(locale, { dateStyle: 'short', timeStyle: 'short' });

export const getAttemptRows = (
  rankedAttempts: readonly Attempt[],
  currentId: number | undefined,
  locale?: string,
): AttemptRow[] =>
  rankedAttempts.map((attempt, index) => ({
    id: attempt.id,
    rank: index + 1,
    name: attempt.name,
    setCode: attempt.seed === undefined ? '—' : formatSeed(attempt.seed),
    score: `${attempt.correct} / ${attempt.total}`,
    percent: `${attempt.percent}%`,
    time: attempt.timedOut ? `${formatDuration(attempt.timeSpentMs)} (time's up)` : formatDuration(attempt.timeSpentMs),
    date: formatAttemptDate(attempt.finishedAt, locale),
    isCurrent: attempt.id === currentId,
  }));
