import { renderHook } from '@testing-library/react';
import { useStepTimer } from '../../src/hooks/useStepTimer';

describe('useStepTimer', () => {
  it('returns time since mount, then since the previous call', () => {
    let time = 1000;
    const now = () => time;
    const { result } = renderHook(() => useStepTimer(now));

    time = 3500;
    expect(result.current()).toBe(2500);

    time = 4000;
    expect(result.current()).toBe(500);
  });

  it('uses Date.now by default', () => {
    const spy = jest.spyOn(Date, 'now').mockReturnValue(10_000);
    const { result } = renderHook(() => useStepTimer());

    spy.mockReturnValue(12_000);
    expect(result.current()).toBe(2000);
    spy.mockRestore();
  });
});
