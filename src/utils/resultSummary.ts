import type { ResultSummary, TestResult } from '../types/testSession';

/** Texts shown at the top of the results, so the component only renders them. */
export const getResultSummary = (
  result: TestResult,
  timedOut: boolean,
  timeSpentLabel: string,
  setCode: string,
): ResultSummary => ({
  score: `${result.correct} / ${result.total}`,
  percent: `(${result.percent}%)`,
  breakdown:
    `Correct: ${result.correct} · Wrong: ${result.incorrect}` +
    (result.unanswered > 0 ? ` (${result.unanswered} unanswered)` : ''),
  setLabel: `Question set #${setCode}`,
  timeLabel: timedOut ? `Time's up! Time spent: ${timeSpentLabel}` : `Finished in ${timeSpentLabel}`,
  timedOut,
});
