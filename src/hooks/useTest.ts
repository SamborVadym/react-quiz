import { useCallback, useEffect, useMemo, useReducer } from 'react';
import { generalKnowledgeTest, type TestDefinition } from '../data/testDefinition';
import { getSessionStorage, loadFromStorage, saveToStorage, TEST_STORAGE_KEY } from '../utils/storage';
import {
  formatCountdown,
  getDeadline,
  getDisplayRemainingMs,
  buildQuestionSet,
  getTestView,
  initialTestState,
  isTestState,
  reduceTest,
  type TestAction,
  type TestState,
} from '../utils/testSession';
import { toSeed } from '../utils/random';
import { useCountdown } from './useCountdown';

interface UseTestOptions {
  test?: TestDefinition;
  storage?: Storage;
  now?: () => number;
  /** Source of new seeds; injectable for tests. */
  random?: () => number;
}

const loadTestState = (storage: Storage): TestState =>
  loadFromStorage(storage, TEST_STORAGE_KEY, isTestState, initialTestState);

export const useTest = ({
  test = generalKnowledgeTest,
  storage = getSessionStorage(),
  now = Date.now,
  random = Math.random,
}: UseTestOptions = {}) => {
  const reducer = useCallback(
    (state: TestState, action: TestAction) => reduceTest(test, state, action),
    [test],
  );
  const [state, dispatch] = useReducer(reducer, storage, loadTestState);

  useEffect(() => {
    saveToStorage(storage, TEST_STORAGE_KEY, state);
  }, [storage, state]);

  const expire = useCallback(() => dispatch({ type: 'finish', now: now() }), [now]);
  const remaining = useCountdown(getDeadline(test, state), expire, now);
  const remainingMs = getDisplayRemainingMs(remaining, test.timeLimitMs);
  const questions = useMemo(() => buildQuestionSet(test, state.seed), [test, state.seed]);
  const view = useMemo(() => getTestView(questions, state), [questions, state]);
  const { currentQuestion, canProceed } = view;

  const select = useCallback(
    (value: string) => {
      if (currentQuestion) {
        dispatch({ type: 'select', questionId: currentQuestion.id, value, now: now() });
      }
    },
    [currentQuestion, now],
  );

  return {
    ...view,
    state,
    title: test.title,
    timeLimitLabel: formatCountdown(test.timeLimitMs),
    remainingMs,
    countdownLabel: formatCountdown(remainingMs),
    questions,
    poolSize: test.questions.length,
    start: useCallback(() => dispatch({ type: 'start', now: now(), seed: toSeed(random()) }), [now, random]),
    retry: useCallback(() => dispatch({ type: 'retry', now: now() }), [now]),
    select,
    next: useCallback(() => {
      if (canProceed) {
        dispatch({ type: 'next', now: now() });
      }
    }, [canProceed, now]),
    back: useCallback(() => dispatch({ type: 'back', now: now() }), [now]),
    /** Manual finish; only once the current question is answered. Time-outs finish regardless. */
    finish: useCallback(() => {
      if (canProceed) {
        dispatch({ type: 'finish', now: now() });
      }
    }, [canProceed, now]),
    reset: useCallback(() => dispatch({ type: 'reset' }), []),
  };
};
