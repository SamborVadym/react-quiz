import { act, renderHook } from '@testing-library/react';
import { useCountdown } from '../../src/hooks/useCountdown';

describe('useCountdown', () => {
  beforeEach(() => {
    jest.useFakeTimers({ now: 0 });
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('returns null and never expires without a deadline', () => {
    const onExpire = jest.fn();
    const { result } = renderHook(() => useCountdown(null, onExpire));

    act(() => jest.advanceTimersByTime(10_000));
    expect(result.current).toBeNull();
    expect(onExpire).not.toHaveBeenCalled();
  });

  it('counts down and calls onExpire at zero', () => {
    const onExpire = jest.fn();
    const { result } = renderHook(() => useCountdown(3000, onExpire));

    expect(result.current).toBe(3000);
    act(() => jest.advanceTimersByTime(1000));
    expect(result.current).toBe(2000);
    expect(onExpire).not.toHaveBeenCalled();

    act(() => jest.advanceTimersByTime(2500));
    expect(result.current).toBe(0);
    expect(onExpire).toHaveBeenCalled();
  });

  it('expires immediately when the deadline has already passed', () => {
    jest.setSystemTime(10_000);
    const onExpire = jest.fn();
    renderHook(() => useCountdown(5000, onExpire));

    expect(onExpire).toHaveBeenCalled();
  });

  it('stops ticking when the deadline is removed', () => {
    const onExpire = jest.fn();
    const { result, rerender } = renderHook(({ deadline }) => useCountdown(deadline, onExpire), {
      initialProps: { deadline: 2000 as number | null },
    });

    rerender({ deadline: null });
    act(() => jest.advanceTimersByTime(5000));
    expect(result.current).toBeNull();
    expect(onExpire).not.toHaveBeenCalled();
  });
});
