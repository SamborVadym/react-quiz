import { useCallback, useEffect, useMemo, useReducer } from 'react';
import { generalKnowledgeTest, type TestDefinition } from '../data/testDefinition';
import { loadFromStorage, saveToStorage, TEST_STORAGE_KEY } from '../utils/storage';
import {
  formatCountdown,
  getDeadline,
  getTestView,
  initialTestState,
  isTestState,
  reduceTest,
  type TestAction,
  type TestState,
} from '../utils/testSession';
import { useCountdown } from './useCountdown';

interface UseTestOptions {
  test?: TestDefinition;
  storage?: Storage;
  now?: () => number;
}

const loadTestState = (storage: Storage): TestState =>
  loadFromStorage(storage, TEST_STORAGE_KEY, isTestState, initialTestState);

export const useTest = ({ test = generalKnowledgeTest, storage = sessionStorage, now = Date.now }: UseTestOptions = {}) => {
  const reducer = useCallback(
    (state: TestState, action: TestAction) => reduceTest(test, state, action),
    [test],
  );
  const [state, dispatch] = useReducer(reducer, storage, loadTestState);

  useEffect(() => {
    saveToStorage(storage, TEST_STORAGE_KEY, state);
  }, [storage, state]);

  const finish = useCallback(() => dispatch({ type: 'finish', now: now() }), [now]);
  const remaining = useCountdown(getDeadline(test, state), finish, now);
  const remainingMs = Math.min(remaining ?? test.timeLimitMs, test.timeLimitMs);
  const view = useMemo(() => getTestView(test, state), [test, state]);
  const { currentQuestion } = view;

  const select = useCallback(
    (value: string) => {
      if (currentQuestion) {
        dispatch({ type: 'select', questionId: currentQuestion.id, value });
      }
    },
    [currentQuestion],
  );

  return {
    ...view,
    state,
    title: test.title,
    timeLimitLabel: formatCountdown(test.timeLimitMs),
    remainingMs,
    countdownLabel: formatCountdown(remainingMs),
    start: useCallback(() => dispatch({ type: 'start', now: now() }), [now]),
    select,
    next: useCallback(() => dispatch({ type: 'next' }), []),
    back: useCallback(() => dispatch({ type: 'back' }), []),
    finish,
    reset: useCallback(() => dispatch({ type: 'reset' }), []),
  };
};
