import { act, renderHook } from '@testing-library/react';
import { useQuizFlow } from '../../src/hooks/useQuizFlow';

describe('useQuizFlow', () => {
  beforeEach(() => {
    jest.useFakeTimers({ now: 1000 });
  });

  afterEach(() => {
    jest.useRealTimers();
    localStorage.clear();
  });

  const setup = (random = () => 0.3) => renderHook(() => useQuizFlow({ random }));

  const completeQuestionnaire = (result: ReturnType<typeof setup>['result']) => {
    for (const answer of ['Olena', 'Kovalenko', '18–30', 'No']) {
      act(() => result.current.quiz.answer(answer));
    }
  };

  it('goes through questionnaire, test and results, then records the attempt', () => {
    const { result } = setup();
    expect(result.current.stage).toBe('profile');

    completeQuestionnaire(result);
    expect(result.current.stage).toBe('intro');
    expect(result.current.name).toBe('Olena Kovalenko');

    act(() => result.current.test.start());
    expect(result.current.stage).toBe('test');
    expect(result.current.test.questions).toHaveLength(10);
    expect(result.current.test.total).toBe(10);

    const [first] = result.current.test.questions;
    act(() => result.current.test.select(first?.correct ?? ''));
    act(() => jest.advanceTimersByTime(30_000));
    act(() => result.current.test.finish());

    expect(result.current.stage).toBe('results');
    expect(result.current.result).toMatchObject({ correct: 1, total: 10 });
    expect(result.current.timeSpentLabel).toBe('30 s');
    expect(result.current.timedOut).toBe(false);
    expect(result.current.setCode).toMatch(/^[0-9A-Z]{7}$/);
    expect(result.current.profile).toEqual([
      { label: 'First name', value: 'Olena' },
      { label: 'Last name', value: 'Kovalenko' },
      { label: 'Age', value: '18–30' },
      { label: 'Student', value: 'No' },
    ]);
    expect(result.current.attemptRows).toEqual([
      expect.objectContaining({ name: 'Olena Kovalenko', score: '1 / 10', setCode: result.current.setCode, isCurrent: true }),
    ]);

    act(() => result.current.restart());
    expect(result.current.stage).toBe('profile');
    expect(result.current.attemptRows[0]?.isCurrent).toBe(false);
  });

  it('retries the same questions without the questionnaire and records each attempt', () => {
    const { result } = setup();
    completeQuestionnaire(result);
    act(() => result.current.test.start());
    const firstSet = result.current.test.questions;
    const firstCode = result.current.setCode;
    act(() => result.current.test.select('any'));
    act(() => result.current.test.finish());

    act(() => jest.advanceTimersByTime(1000));
    act(() => result.current.retry());

    expect(result.current.stage).toBe('test');
    expect(result.current.test.questions).toEqual(firstSet);
    expect(result.current.test.countdownLabel).toBe('10:00');
    expect(result.current.test.currentAnswer).toBeUndefined();

    act(() => result.current.test.select('any'));
    act(() => result.current.test.finish());
    expect(result.current.attemptRows).toHaveLength(2);
    expect(result.current.attemptRows.every(({ setCode }) => setCode === firstCode)).toBe(true);
  });

  it('starts new random questions for the same person', () => {
    let value = 0.3;
    const { result } = setup(() => value);
    completeQuestionnaire(result);
    act(() => result.current.test.start());
    const firstIds = result.current.test.questions.map(({ id }) => id);
    act(() => result.current.test.select('any'));
    act(() => result.current.test.finish());

    value = 0.8;
    act(() => jest.advanceTimersByTime(1000));
    act(() => result.current.newTest());

    expect(result.current.stage).toBe('test');
    expect(result.current.name).toBe('Olena Kovalenko');
    expect(result.current.test.questions.map(({ id }) => id)).not.toEqual(firstIds);
  });
});
