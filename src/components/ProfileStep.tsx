import type { AnswerHandler } from '../types/common';
import type { Question } from '../types/quiz';
import { ProgressBar } from './ProgressBar';
import { QuestionView } from './QuestionView';
import { QuizHeader } from './QuizHeader';

interface ProfileStepProps {
  question: Question;
  answer: string | undefined;
  stepLabel: string;
  progress: number;
  canGoBack: boolean;
  onBack: () => void;
  onAnswer: AnswerHandler;
}

export const ProfileStep = ({
  question,
  answer,
  stepLabel,
  progress,
  canGoBack,
  onBack,
  onAnswer,
}: ProfileStepProps) => (
  <>
    <QuizHeader title="About you" stepLabel={stepLabel} canGoBack={canGoBack} onBack={onBack} />
    <ProgressBar value={progress} label="Questionnaire progress" />
    <QuestionView key={question.id} question={question} answer={answer} onAnswer={onAnswer} />
  </>
);
