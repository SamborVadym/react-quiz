import { questions } from '../data/questions';
import {
  addTime,
  formatStepLabel,
  getProgress,
  getTotalTime,
  getVisibleQuestions,
  initialQuizState,
  pruneAnswers,
  reduceQuiz,
  type QuizState,
} from './quiz';

const ids = (list: readonly { id: string }[]) => list.map(({ id }) => id);

describe('getVisibleQuestions', () => {
  it('hides the pregnancy question until "Female" is selected', () => {
    expect(ids(getVisibleQuestions(questions, {}))).toEqual(['sex', 'allergies']);
    expect(ids(getVisibleQuestions(questions, { sex: 'Male' }))).toEqual(['sex', 'allergies']);
    expect(ids(getVisibleQuestions(questions, { sex: 'Female' }))).toEqual(['sex', 'pregnancy', 'allergies']);
  });
});

describe('pruneAnswers', () => {
  it('drops answers of questions that became hidden', () => {
    expect(pruneAnswers(questions, { sex: 'Male', pregnancy: 'Yes', allergies: 'none' })).toEqual({
      sex: 'Male',
      allergies: 'none',
    });
  });

  it('keeps answers of visible questions', () => {
    const answers = { sex: 'Female', pregnancy: 'No' };
    expect(pruneAnswers(questions, answers)).toEqual(answers);
  });
});

describe('time helpers', () => {
  it('adds elapsed time per question and ignores negative values', () => {
    const times = addTime(addTime({}, 'sex', 1000), 'sex', 500);
    expect(times).toEqual({ sex: 1500 });
    expect(addTime(times, 'allergies', -20)).toEqual({ sex: 1500, allergies: 0 });
  });

  it('sums all times', () => {
    expect(getTotalTime({})).toBe(0);
    expect(getTotalTime({ a: 1000, b: 2500 })).toBe(3500);
  });
});

describe('getProgress', () => {
  it.each([
    [0, 2, 0],
    [1, 2, 50],
    [1, 3, 33],
    [2, 3, 67],
    [3, 3, 100],
    [5, 3, 100],
    [0, 0, 100],
  ])('step %i of %i is %i%%', (step, total, expected) => {
    expect(getProgress(step, total)).toBe(expected);
  });
});

describe('formatStepLabel', () => {
  it('shows a 1-based step or "Done"', () => {
    expect(formatStepLabel(0, 3)).toBe('1 / 3');
    expect(formatStepLabel(2, 3)).toBe('3 / 3');
    expect(formatStepLabel(3, 3)).toBe('Done');
  });
});

describe('reduceQuiz', () => {
  const reduce = (state: QuizState, action: Parameters<typeof reduceQuiz>[2]) =>
    reduceQuiz(questions, state, action);

  it('saves an answer, adds time and moves forward', () => {
    const state = reduce(initialQuizState, { type: 'answer', questionId: 'sex', value: 'Female', elapsed: 1200 });
    expect(state).toEqual({ step: 1, answers: { sex: 'Female' }, times: { sex: 1200 } });
  });

  it('never moves past the completion step', () => {
    const done: QuizState = { step: 2, answers: { sex: 'Male', allergies: 'none' }, times: {} };
    const state = reduce(done, { type: 'answer', questionId: 'allergies', value: 'dust', elapsed: 0 });
    expect(state.step).toBe(2);
  });

  it('removes the pregnancy answer when sex changes to "Male"', () => {
    const female: QuizState = { step: 0, answers: { sex: 'Female', pregnancy: 'Yes' }, times: {} };
    const state = reduce(female, { type: 'answer', questionId: 'sex', value: 'Male', elapsed: 0 });
    expect(state.answers).toEqual({ sex: 'Male' });
    expect(state.step).toBe(1);
  });

  it('goes back without going below zero', () => {
    const state = reduce({ ...initialQuizState, step: 1 }, { type: 'back', questionId: 'allergies', elapsed: 300 });
    expect(state).toEqual({ step: 0, answers: {}, times: { allergies: 300 } });
    expect(reduce(state, { type: 'back', questionId: 'sex', elapsed: 0 }).step).toBe(0);
  });

  it('resets to the initial state', () => {
    const state: QuizState = { step: 2, answers: { sex: 'Male' }, times: { sex: 1 } };
    expect(reduce(state, { type: 'reset' })).toBe(initialQuizState);
  });
});
