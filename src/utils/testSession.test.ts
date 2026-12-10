import { miniTest } from '../test-utils/testFixtures';
import {
  createAttempt,
  formatCountdown,
  getDeadline,
  getFlowStage,
  getRemainingMs,
  getTestView,
  getTimeSpentLabel,
  gradeTest,
  initialTestState,
  isTestState,
  reduceTest,
  type TestAction,
  type TestState,
} from './testSession';

const reduce = (state: TestState, action: TestAction) => reduceTest(miniTest, state, action);
const running: TestState = { ...initialTestState, status: 'running', startedAt: 1000 };

describe('reduceTest', () => {
  it('starts the test at the given time', () => {
    expect(reduce(initialTestState, { type: 'start', now: 1000 })).toEqual(running);
  });

  it('does not restart a running test', () => {
    const state = { ...running, step: 2 };
    expect(reduce(state, { type: 'start', now: 5000 })).toBe(state);
  });

  it('starts a fresh attempt after finishing', () => {
    const finished: TestState = { ...running, status: 'finished', finishedAt: 2000, answers: { q1: '4' } };
    expect(reduce(finished, { type: 'start', now: 9000 })).toEqual({ ...running, startedAt: 9000 });
  });

  it('selects and changes answers', () => {
    const once = reduce(running, { type: 'select', questionId: 'q1', value: '3' });
    const twice = reduce(once, { type: 'select', questionId: 'q1', value: '4' });
    expect(twice.answers).toEqual({ q1: '4' });
  });

  it('moves between questions within bounds', () => {
    expect(reduce(running, { type: 'back' }).step).toBe(0);
    const last = reduce(reduce(reduce(running, { type: 'next' }), { type: 'next' }), { type: 'next' });
    expect(last.step).toBe(2);
    expect(reduce(last, { type: 'back' }).step).toBe(1);
  });

  it('ignores actions unless running', () => {
    expect(reduce(initialTestState, { type: 'select', questionId: 'q1', value: '4' })).toBe(initialTestState);
    expect(reduce(initialTestState, { type: 'next' })).toBe(initialTestState);
    expect(reduce(initialTestState, { type: 'finish', now: 1 })).toBe(initialTestState);
  });

  it('finishes before the deadline', () => {
    expect(reduce(running, { type: 'finish', now: 31_000 })).toMatchObject({
      status: 'finished',
      finishedAt: 31_000,
      timedOut: false,
    });
  });

  it('marks a finish after the deadline as timed out at the deadline', () => {
    expect(reduce(running, { type: 'finish', now: 500_000 })).toMatchObject({
      status: 'finished',
      finishedAt: 61_000,
      timedOut: true,
    });
  });

  it('keeps the state if a running test has no start time', () => {
    const broken = { ...running, startedAt: null };
    expect(reduce(broken, { type: 'finish', now: 1 })).toBe(broken);
  });

  it('resets', () => {
    expect(reduce(running, { type: 'reset' })).toBe(initialTestState);
  });
});

describe('deadline', () => {
  it('exists only while running', () => {
    expect(getDeadline(miniTest, initialTestState)).toBeNull();
    expect(getDeadline(miniTest, running)).toBe(61_000);
    expect(getDeadline(miniTest, { ...running, status: 'finished', finishedAt: 2 })).toBeNull();
  });

  it('never returns negative remaining time', () => {
    expect(getRemainingMs(61_000, 1000)).toBe(60_000);
    expect(getRemainingMs(61_000, 99_000)).toBe(0);
  });
});

describe('gradeTest', () => {
  it('counts correct, wrong and unanswered questions', () => {
    const result = gradeTest(miniTest.questions, { q1: '4', q2: 'Rome' });

    expect(result).toMatchObject({ total: 3, correct: 1, incorrect: 2, unanswered: 1, percent: 33 });
    expect(result.items).toEqual([
      { id: 'q1', title: '2 + 2?', answer: '4', correct: '4', isCorrect: true },
      { id: 'q2', title: 'Capital of France?', answer: 'Rome', correct: 'Paris', isCorrect: false },
      { id: 'q3', title: 'Water formula?', answer: undefined, correct: 'H2O', isCorrect: false },
    ]);
  });

  it('handles an empty test', () => {
    expect(gradeTest([], {})).toMatchObject({ total: 0, correct: 0, percent: 0 });
  });
});

describe('formatCountdown', () => {
  it.each([
    [600_000, '10:00'],
    [599_001, '10:00'],
    [59_000, '00:59'],
    [500, '00:01'],
    [0, '00:00'],
    [-5, '00:00'],
  ])('%i ms → %s', (ms, expected) => {
    expect(formatCountdown(ms)).toBe(expected);
  });
});

describe('getTimeSpentLabel', () => {
  it('shows the duration of a finished test', () => {
    expect(getTimeSpentLabel({ ...running, status: 'finished', finishedAt: 43_000 })).toBe('42 s');
    expect(getTimeSpentLabel(running)).toBe('0 s');
  });
});

describe('getTestView', () => {
  it('describes the current question and progress', () => {
    const view = getTestView(miniTest, { ...running, step: 1, answers: { q1: '4', q2: 'Paris' } });

    expect(view).toMatchObject({
      currentAnswer: 'Paris',
      step: 1,
      total: 3,
      stepLabel: '2 / 3',
      progress: 67,
      answeredCount: 2,
      answeredLabel: 'Answered 2 of 3',
      isFirst: false,
      isLast: false,
    });
    expect(view.currentQuestion?.id).toBe('q2');
  });

  it('clamps the step and handles an empty test', () => {
    expect(getTestView(miniTest, { ...running, step: 7 })).toMatchObject({ step: 2, isLast: true });
    expect(getTestView({ ...miniTest, questions: [] }, running)).toMatchObject({
      currentQuestion: undefined,
      currentAnswer: undefined,
      progress: 0,
    });
  });
});

describe('isTestState', () => {
  it('accepts valid states', () => {
    expect(isTestState(initialTestState)).toBe(true);
    expect(isTestState(running)).toBe(true);
    expect(isTestState({ ...running, status: 'finished', finishedAt: 5 })).toBe(true);
  });

  it.each([
    null,
    'x',
    { ...running, status: 'paused' },
    { ...running, startedAt: null },
    { ...running, startedAt: -1 },
    { ...running, finishedAt: 'later' },
    { ...running, status: 'finished', finishedAt: null },
    { ...running, timedOut: 'no' },
    { ...running, step: 1.5 },
    { ...running, answers: { q1: 4 } },
  ])('rejects %p', (value) => {
    expect(isTestState(value)).toBe(false);
  });
});

describe('getFlowStage', () => {
  it.each([
    [false, 'idle', 'profile'],
    [true, 'idle', 'intro'],
    [true, 'running', 'test'],
    [false, 'running', 'test'],
    [true, 'finished', 'results'],
  ] as const)('profile complete %p, test %s → %s', (complete, status, stage) => {
    expect(getFlowStage(complete, status)).toBe(stage);
  });
});

describe('createAttempt', () => {
  const result = gradeTest(miniTest.questions, { q1: '4' });

  it('creates an attempt for a finished test', () => {
    const finished: TestState = { ...running, status: 'finished', finishedAt: 31_000, timedOut: false };

    expect(createAttempt('Olena K', finished, result)).toEqual({
      id: 1000,
      name: 'Olena K',
      correct: 1,
      total: 3,
      percent: 33,
      timeSpentMs: 30_000,
      finishedAt: 31_000,
      timedOut: false,
    });
  });

  it('returns null until the test is finished', () => {
    expect(createAttempt('Olena K', running, result)).toBeNull();
  });
});
