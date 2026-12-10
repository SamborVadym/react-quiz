import { useCallback, useEffect, useMemo, useReducer } from 'react';
import { questions as defaultQuestions, type Question } from '../data/questions';
import {
  getProgress,
  getTotalTime,
  getVisibleQuestions,
  reduceQuiz,
  type QuizAction,
  type QuizState,
} from '../utils/quiz';
import { loadQuizState, saveQuizState } from '../utils/storage';
import { useStepTimer } from './useStepTimer';

interface UseQuizOptions {
  questions?: readonly Question[];
  storage?: Storage;
  now?: () => number;
}

export const useQuiz = ({
  questions = defaultQuestions,
  storage = sessionStorage,
  now = Date.now,
}: UseQuizOptions = {}) => {
  const reducer = useCallback(
    (state: QuizState, action: QuizAction) => reduceQuiz(questions, state, action),
    [questions],
  );
  const [state, dispatch] = useReducer(reducer, storage, loadQuizState);
  const takeElapsed = useStepTimer(now);

  useEffect(() => {
    saveQuizState(storage, state);
  }, [storage, state]);

  const visibleQuestions = useMemo(
    () => getVisibleQuestions(questions, state.answers),
    [questions, state.answers],
  );
  const total = visibleQuestions.length;
  const step = Math.min(state.step, total);
  const currentQuestion = visibleQuestions[step];
  const isComplete = currentQuestion === undefined;

  const answer = useCallback(
    (value: string) => {
      if (currentQuestion) {
        dispatch({ type: 'answer', questionId: currentQuestion.id, value, elapsed: takeElapsed() });
      }
    },
    [currentQuestion, takeElapsed],
  );

  const goBack = useCallback(() => {
    if (currentQuestion && step > 0) {
      dispatch({ type: 'back', questionId: currentQuestion.id, elapsed: takeElapsed() });
    }
  }, [currentQuestion, step, takeElapsed]);

  const reset = useCallback(() => {
    takeElapsed();
    dispatch({ type: 'reset' });
  }, [takeElapsed]);

  return {
    currentQuestion,
    currentAnswer: currentQuestion ? state.answers[currentQuestion.id] : undefined,
    step,
    total,
    isComplete,
    canGoBack: !isComplete && step > 0,
    progress: getProgress(step, total),
    totalTime: getTotalTime(state.times),
    answer,
    goBack,
    reset,
  };
};
