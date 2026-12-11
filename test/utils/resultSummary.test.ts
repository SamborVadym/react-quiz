import { getResultSummary } from '../../src/utils/resultSummary';
import type { TestResult } from '../../src/utils/testSession';

const result = (overrides: Partial<TestResult> = {}): TestResult => ({
  total: 10,
  correct: 7,
  incorrect: 3,
  unanswered: 0,
  percent: 70,
  items: [],
  ...overrides,
});

describe('getResultSummary', () => {
  it('describes a finished test', () => {
    expect(getResultSummary(result(), false, '2 min 05 s', '0001ABC')).toEqual({
      score: '7 / 10',
      percent: '(70%)',
      breakdown: 'Correct: 7 · Wrong: 3',
      setLabel: 'Question set #0001ABC',
      timeLabel: 'Finished in 2 min 05 s',
      timedOut: false,
    });
  });

  it('mentions unanswered questions and a time-out', () => {
    const summary = getResultSummary(result({ correct: 4, incorrect: 6, unanswered: 2, percent: 40 }), true, '10 min 00 s', 'X');

    expect(summary.breakdown).toBe('Correct: 4 · Wrong: 6 (2 unanswered)');
    expect(summary.timeLabel).toBe("Time's up! Time spent: 10 min 00 s");
    expect(summary.timedOut).toBe(true);
  });
});
