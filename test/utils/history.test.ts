import type { Attempt } from '../../src/types/history';
import {
  addAttempt,
  getAttemptRows,
  isAttempt,
  isAttemptList,
  MAX_ATTEMPTS,
  sortAttempts,
} from '../../src/utils/history';

const attempt = (overrides: Partial<Attempt>): Attempt => ({
  id: 1,
  seed: 35,
  name: 'Olena Kovalenko',
  correct: 5,
  total: 10,
  percent: 50,
  timeSpentMs: 120_000,
  finishedAt: 1_000_000,
  timedOut: false,
  ...overrides,
});

describe('isAttempt', () => {
  it('validates attempts and lists', () => {
    expect(isAttempt(attempt({}))).toBe(true);
    expect(isAttemptList([attempt({})])).toBe(true);
    expect(isAttemptList([])).toBe(true);
  });

  it.each([null, 'x', { ...attempt({}), name: 1 }, { ...attempt({}), correct: 1.5 }, { ...attempt({}), timedOut: 1 }])(
    'rejects %p',
    (value) => {
      expect(isAttempt(value)).toBe(false);
    },
  );

  it('accepts attempts saved before seeds existed and rejects bad seeds', () => {
    const { seed: _seed, ...legacy } = attempt({});
    expect(isAttempt(legacy)).toBe(true);
    expect(isAttempt({ ...attempt({}), seed: -1 })).toBe(false);
  });

  it('rejects non-arrays', () => {
    expect(isAttemptList({})).toBe(false);
    expect(isAttemptList([attempt({}), null])).toBe(false);
  });
});

describe('sortAttempts', () => {
  it('ranks by score, then by time, then by date', () => {
    const best = attempt({ id: 1, percent: 90 });
    const fast = attempt({ id: 2, percent: 50, timeSpentMs: 60_000 });
    const early = attempt({ id: 3, percent: 50, finishedAt: 10 });
    const late = attempt({ id: 4, percent: 50, finishedAt: 20 });

    expect(sortAttempts([late, early, fast, best]).map(({ id }) => id)).toEqual([1, 2, 3, 4]);
  });
});

describe('addAttempt', () => {
  it('adds an attempt only once', () => {
    const list = addAttempt([], attempt({ id: 7 }));
    expect(addAttempt(list, attempt({ id: 7 }))).toHaveLength(1);
  });

  it('keeps only the most recent attempts', () => {
    const many = Array.from({ length: MAX_ATTEMPTS }, (_, index) => attempt({ id: index + 1, finishedAt: index + 1 }));
    const next = addAttempt(many, attempt({ id: 999, finishedAt: 10_000 }));

    expect(next).toHaveLength(MAX_ATTEMPTS);
    expect(next.some(({ id }) => id === 999)).toBe(true);
    expect(next.some(({ id }) => id === 1)).toBe(false);
  });
});

describe('getAttemptRows', () => {
  it('formats rows and marks the current attempt', () => {
    const rows = getAttemptRows(
      [attempt({ id: 1, percent: 80, correct: 8 }), attempt({ id: 2, timedOut: true, timeSpentMs: 600_000 })],
      2,
      'en-GB',
    );

    expect(rows[0]).toMatchObject({
      rank: 1,
      setCode: '000000Z',
      name: 'Olena Kovalenko',
      score: '8 / 10',
      percent: '80%',
      time: '2 min 00 s',
      isCurrent: false,
    });
    expect(rows[0]?.date).toMatch(/\d/);
    const { seed: _seed, ...legacy } = attempt({ id: 3 });
    expect(getAttemptRows([legacy], undefined)[0]?.setCode).toBe('—');
    expect(rows[1]).toMatchObject({ rank: 2, time: "10 min 00 s (time's up)", isCurrent: true });
  });
});
