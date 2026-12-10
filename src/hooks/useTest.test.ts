import { act, renderHook } from '@testing-library/react';
import { miniTest } from '../test-utils/testFixtures';
import { TEST_STORAGE_KEY } from '../utils/storage';
import { useTest } from './useTest';

describe('useTest', () => {
  beforeEach(() => {
    jest.useFakeTimers({ now: 1000 });
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  const setup = () => renderHook(() => useTest({ test: miniTest, storage: sessionStorage }));

  it('waits for start with the full time on the clock', () => {
    const { result } = setup();

    expect(result.current.state.status).toBe('idle');
    expect(result.current).toMatchObject({ countdownLabel: '01:00', timeLimitLabel: '01:00', title: 'Mini test' });
  });

  it('runs through questions and finishes manually', () => {
    const { result } = setup();

    act(() => result.current.start());
    act(() => result.current.select('4'));
    act(() => result.current.next());
    expect(result.current.currentQuestion?.id).toBe('q2');
    act(() => result.current.back());
    expect(result.current.currentAnswer).toBe('4');

    act(() => jest.advanceTimersByTime(20_000));
    expect(result.current.countdownLabel).toBe('00:40');

    act(() => result.current.finish());
    expect(result.current.state).toMatchObject({ status: 'finished', timedOut: false, finishedAt: 21_000 });
  });

  it('finishes automatically when the time is up', () => {
    const { result } = setup();

    act(() => result.current.start());
    act(() => jest.advanceTimersByTime(61_000));

    expect(result.current.state).toMatchObject({ status: 'finished', timedOut: true, finishedAt: 61_000 });
  });

  it('persists a running test and finishes it on restore if time ran out', () => {
    const first = setup();
    act(() => first.result.current.start());
    first.unmount();

    expect(JSON.parse(sessionStorage.getItem(TEST_STORAGE_KEY) ?? 'null')).toMatchObject({ status: 'running' });

    jest.setSystemTime(500_000);
    const { result } = setup();
    expect(result.current.state).toMatchObject({ status: 'finished', timedOut: true });
  });

  it('ignores select when there is no current question and resets', () => {
    const { result } = renderHook(() => useTest({ test: { ...miniTest, questions: [] } }));

    act(() => result.current.start());
    act(() => result.current.select('x'));
    expect(result.current.state.answers).toEqual({});

    act(() => result.current.reset());
    expect(result.current.state.status).toBe('idle');
  });
});
