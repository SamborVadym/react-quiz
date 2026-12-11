import { act, renderHook } from '@testing-library/react';
import { miniTest } from '../test-utils/testFixtures';
import { TEST_STORAGE_KEY } from '../../src/utils/storage';
import { useTest } from '../../src/hooks/useTest';

describe('useTest', () => {
  beforeEach(() => {
    jest.useFakeTimers({ now: 1000 });
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  let seedSource = 0.25;
  const setup = () =>
    renderHook(() => useTest({ test: miniTest, storage: sessionStorage, random: () => seedSource }));

  it('waits for start with the full time on the clock', () => {
    const { result } = setup();

    expect(result.current.state.status).toBe('idle');
    expect(result.current).toMatchObject({ countdownLabel: '01:00', timeLimitLabel: '01:00', title: 'Mini test' });
  });

  it('runs through questions and finishes manually', () => {
    const { result } = setup();

    act(() => result.current.start());
    const [first, second] = result.current.questions;
    expect(result.current.currentQuestion).toEqual(first);
    act(() => result.current.select(first?.correct ?? ''));
    act(() => result.current.next());
    expect(result.current.currentQuestion).toEqual(second);
    act(() => result.current.back());
    expect(result.current.currentAnswer).toBe(first?.correct);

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

  it('does not accept an answer given after the time is up, even before the timer ticks', () => {
    const { result } = setup();

    act(() => result.current.start());
    jest.setSystemTime(1000 + 60_000);
    act(() => result.current.select(result.current.currentQuestion?.options[0] ?? ''));

    expect(result.current.state).toMatchObject({ status: 'finished', timedOut: true, finishedAt: 61_000, answers: {} });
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

  it('retries with the same questions and starts new ones with a new seed', () => {
    const { result } = setup();

    act(() => result.current.start());
    const firstSet = result.current.questions;
    expect(result.current.poolSize).toBe(3);
    act(() => result.current.select('x'));
    act(() => result.current.finish());

    jest.setSystemTime(50_000);
    act(() => result.current.retry());
    expect(result.current.state).toMatchObject({ status: 'running', startedAt: 50_000, answers: {} });
    expect(result.current.questions).toEqual(firstSet);

    act(() => result.current.select('x'));
    act(() => result.current.finish());
    seedSource = 0.75;
    act(() => result.current.start());
    expect(result.current.state.seed).toBe(Math.floor(0.75 * 0xffff_ffff));
    seedSource = 0.25;
  });

  it('uses Math.random for seeds by default', () => {
    const spy = jest.spyOn(Math, 'random').mockReturnValue(0.5);
    const { result } = renderHook(() => useTest({ test: miniTest }));

    act(() => result.current.start());
    expect(result.current.state.seed).toBe(Math.floor(0.5 * 0xffff_ffff));
    spy.mockRestore();
  });

  it('does not go next or finish manually until the current question is answered', () => {
    const { result } = setup();

    act(() => result.current.start());
    expect(result.current.canProceed).toBe(false);

    act(() => result.current.next());
    act(() => result.current.finish());
    expect(result.current.state).toMatchObject({ status: 'running', step: 0 });

    act(() => result.current.select(result.current.questions[0]?.options[0] ?? ''));
    expect(result.current.canProceed).toBe(true);
    act(() => result.current.next());
    expect(result.current.state.step).toBe(1);
    expect(result.current.canProceed).toBe(false);
  });

  it('still finishes on time-out with unanswered questions', () => {
    const { result } = setup();

    act(() => result.current.start());
    act(() => jest.advanceTimersByTime(60_000));

    expect(result.current.state).toMatchObject({ status: 'finished', timedOut: true, answers: {} });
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
