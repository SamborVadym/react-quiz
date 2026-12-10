import { useCallback, useEffect, useMemo } from 'react';
import { questions } from '../data/questions';
import { generalKnowledgeTest } from '../data/testDefinition';
import { getAttemptRows } from '../utils/history';
import { formatSeed } from '../utils/random';
import { getDisplayName, getProfileSummary } from '../utils/quiz';
import { createAttempt, getFlowStage, getTimeSpentLabel, gradeTest } from '../utils/testSession';
import { useAttemptHistory } from './useAttemptHistory';
import { useQuiz } from './useQuiz';
import { useTest } from './useTest';

interface UseQuizFlowOptions {
  sessionStorage?: Storage;
  historyStorage?: Storage;
  now?: () => number;
  random?: () => number;
}

/** Questionnaire first, then the timed test, then results and the attempt history. */
export const useQuizFlow = ({
  sessionStorage: session = sessionStorage,
  historyStorage = localStorage,
  now = Date.now,
  random = Math.random,
}: UseQuizFlowOptions = {}) => {
  const quiz = useQuiz({ questions, storage: session, now });
  const test = useTest({ test: generalKnowledgeTest, storage: session, now, random });
  const history = useAttemptHistory(historyStorage);
  const { record } = history;

  const stage = getFlowStage(quiz.isComplete, test.state.status);
  const name = getDisplayName(quiz.answers);
  const profile = useMemo(() => getProfileSummary(questions, quiz.answers), [quiz.answers]);
  const result = useMemo(
    () => gradeTest(test.questions, test.state.answers),
    [test.questions, test.state.answers],
  );
  const attempt = useMemo(() => createAttempt(name, test.state, result), [name, test.state, result]);

  const attemptRows = useMemo(
    () => getAttemptRows(history.attempts, attempt?.id),
    [history.attempts, attempt?.id],
  );

  useEffect(() => {
    if (attempt) {
      record(attempt);
    }
  }, [attempt, record]);

  const { reset: resetQuiz } = quiz;
  const { reset: resetTest } = test;
  const restart = useCallback(() => {
    resetTest();
    resetQuiz();
  }, [resetQuiz, resetTest]);

  return {
    stage,
    quiz,
    test,
    name,
    profile,
    result,
    timedOut: test.state.timedOut,
    timeSpentLabel: getTimeSpentLabel(test.state),
    attemptRows,
    setCode: formatSeed(test.state.seed),
    /** Same questions in the same order, new timer. */
    retry: test.retry,
    /** New random questions for the same person. */
    newTest: test.start,
    /** Back to the questionnaire for a new person. */
    restart,
  };
};
