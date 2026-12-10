import { act, renderHook } from '@testing-library/react';
import { HISTORY_STORAGE_KEY, type Attempt } from '../../src/utils/history';
import { useAttemptHistory } from '../../src/hooks/useAttemptHistory';

const attempt = (id: number, percent: number): Attempt => ({
  id,
  name: `User ${id}`,
  correct: percent / 10,
  total: 10,
  percent,
  timeSpentMs: 1000,
  finishedAt: id,
  timedOut: false,
});

describe('useAttemptHistory', () => {
  afterEach(() => {
    localStorage.clear();
  });

  it('records attempts, ranks them and saves to storage', () => {
    const { result } = renderHook(() => useAttemptHistory(localStorage));

    act(() => result.current.record(attempt(1, 40)));
    act(() => result.current.record(attempt(2, 90)));
    act(() => result.current.record(attempt(2, 90)));

    expect(result.current.attempts.map(({ id }) => id)).toEqual([2, 1]);
    expect(JSON.parse(localStorage.getItem(HISTORY_STORAGE_KEY) ?? '[]')).toHaveLength(2);
  });

  it('loads saved attempts and uses localStorage by default', () => {
    localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify([attempt(5, 70)]));
    const { result } = renderHook(() => useAttemptHistory());

    expect(result.current.attempts).toHaveLength(1);
  });
});
