import { act, renderHook } from '@testing-library/react';
import type { Question } from '../../src/data/questions';
import { healthQuestions } from '../test-utils/fixtures';
import { STORAGE_KEY } from '../../src/utils/storage';
import { useQuiz } from '../../src/hooks/useQuiz';

const setup = (startAt = 0) => {
  let time = startAt;
  const clock = {
    advance: (ms: number) => {
      time += ms;
    },
  };
  const hook = renderHook(() => useQuiz({ questions: healthQuestions, storage: sessionStorage, now: () => time }));
  return { ...hook, clock };
};

describe('useQuiz', () => {
  it('starts at the first question', () => {
    const { result } = setup();

    expect(result.current.currentQuestion?.id).toBe('sex');
    expect(result.current).toMatchObject({ step: 0, total: 2, progress: 0, isComplete: false, canGoBack: false });
  });

  it('walks the female branch through all three questions', () => {
    const { result } = setup();

    act(() => result.current.answer('Female'));
    expect(result.current.currentQuestion?.id).toBe('pregnancy');
    expect(result.current).toMatchObject({ step: 1, total: 3, progress: 33, canGoBack: true });

    act(() => result.current.answer('No'));
    expect(result.current.currentQuestion?.id).toBe('allergies');

    act(() => result.current.answer('none'));
    expect(result.current).toMatchObject({ isComplete: true, progress: 100, canGoBack: false });
    expect(result.current.currentQuestion).toBeUndefined();
    expect(result.current.currentAnswer).toBeUndefined();
  });

  it('skips the pregnancy question for the male branch', () => {
    const { result } = setup();

    act(() => result.current.answer('Male'));
    expect(result.current.currentQuestion?.id).toBe('allergies');
    expect(result.current.total).toBe(2);
  });

  it('goes back and exposes the previous answer', () => {
    const { result } = setup();

    act(() => result.current.answer('Female'));
    act(() => result.current.goBack());

    expect(result.current.currentQuestion?.id).toBe('sex');
    expect(result.current.currentAnswer).toBe('Female');
  });

  it('ignores back on the first question and answers after completion', () => {
    const { result } = setup();

    act(() => result.current.goBack());
    expect(result.current.step).toBe(0);

    act(() => result.current.answer('Male'));
    act(() => result.current.answer('none'));
    act(() => result.current.answer('ignored'));
    act(() => result.current.goBack());

    expect(result.current.isComplete).toBe(true);
    expect(result.current.step).toBe(2);
  });

  it('tracks time spent on each question', () => {
    const { result, clock } = setup(1000);

    clock.advance(2000);
    act(() => result.current.answer('Male'));
    clock.advance(3000);
    act(() => result.current.answer('pollen'));

    expect(result.current.totalTime).toBe(5000);
  });

  it('resets answers, time and step', () => {
    const { result, clock } = setup();

    clock.advance(1000);
    act(() => result.current.answer('Male'));
    act(() => result.current.reset());

    expect(result.current).toMatchObject({ step: 0, totalTime: 0, currentAnswer: undefined });
  });

  it('persists state and restores it on the next mount', () => {
    const first = setup();
    act(() => first.result.current.answer('Female'));
    first.unmount();

    expect(JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? 'null')).toMatchObject({
      step: 1,
      answers: { sex: 'Female' },
    });

    const { result } = setup();
    expect(result.current.currentQuestion?.id).toBe('pregnancy');
  });

  it('clamps a restored step that is out of range', () => {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ step: 9, answers: { sex: 'Male' }, times: {} }));
    const { result } = setup();

    expect(result.current).toMatchObject({ step: 2, isComplete: true });
  });

  it('accepts custom questions and uses defaults when no options are given', () => {
    const custom: Question[] = [{ id: 'q', type: 'text', title: 'Anything?', label: 'Q' }];
    const { result } = renderHook(() => useQuiz({ questions: custom }));
    expect(result.current.currentQuestion?.id).toBe('q');

    const defaults = renderHook(() => useQuiz());
    expect(defaults.result.current.currentQuestion?.id).toBe('firstName');
  });
});
