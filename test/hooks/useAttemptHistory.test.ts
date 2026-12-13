import { act, renderHook } from '@testing-library/react';
import type { Attempt } from '../../src/types/history';
import { HISTORY_STORAGE_KEY } from '../../src/utils/history';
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
  it('records attempts, ranks them and saves to storage', () => {
    const { result } = renderHook(() => useAttemptHistory(sessionStorage));

    act(() => result.current.record(attempt(1, 40)));
    act(() => result.current.record(attempt(2, 90)));
    act(() => result.current.record(attempt(2, 90)));

    expect(result.current.attempts.map(({ id }) => id)).toEqual([2, 1]);
    expect(JSON.parse(sessionStorage.getItem(HISTORY_STORAGE_KEY) ?? '[]')).toHaveLength(2);
  });

  it('loads saved attempts and uses sessionStorage by default, never localStorage', () => {
    sessionStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify([attempt(5, 70)]));
    const { result } = renderHook(() => useAttemptHistory());

    expect(result.current.attempts).toHaveLength(1);

    act(() => result.current.record(attempt(6, 80)));
    expect(JSON.parse(sessionStorage.getItem(HISTORY_STORAGE_KEY) ?? '[]')).toHaveLength(2);
    expect(localStorage.length).toBe(0);
  });
});
