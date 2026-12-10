import { act, renderHook } from '@testing-library/react';
import { generalKnowledgeTest } from '../data/testDefinition';
import { useQuizFlow } from './useQuizFlow';

describe('useQuizFlow', () => {
  beforeEach(() => {
    jest.useFakeTimers({ now: 1000 });
  });

  afterEach(() => {
    jest.useRealTimers();
    localStorage.clear();
  });

  it('goes through questionnaire, test and results, then records the attempt', () => {
    const { result } = renderHook(() => useQuizFlow());
    expect(result.current.stage).toBe('profile');

    for (const answer of ['Olena', 'Kovalenko', '18–30', 'No']) {
      act(() => result.current.quiz.answer(answer));
    }
    expect(result.current.stage).toBe('intro');
    expect(result.current.name).toBe('Olena Kovalenko');

    act(() => result.current.test.start());
    expect(result.current.stage).toBe('test');

    const [first] = generalKnowledgeTest.questions;
    act(() => result.current.test.select(first?.correct ?? ''));
    act(() => jest.advanceTimersByTime(30_000));
    act(() => result.current.test.finish());

    expect(result.current.stage).toBe('results');
    expect(result.current.result.correct).toBe(1);
    expect(result.current.timeSpentLabel).toBe('30 s');
    expect(result.current.timedOut).toBe(false);
    expect(result.current.profile).toEqual([
      { label: 'First name', value: 'Olena' },
      { label: 'Last name', value: 'Kovalenko' },
      { label: 'Age', value: '18–30' },
      { label: 'Student', value: 'No' },
    ]);
    expect(result.current.attemptRows).toEqual([
      expect.objectContaining({ name: 'Olena Kovalenko', score: '1 / 15', isCurrent: true }),
    ]);

    act(() => result.current.restart());
    expect(result.current.stage).toBe('profile');
    expect(result.current.attemptRows[0]?.isCurrent).toBe(false);
  });
});
