import { CompletionScreen } from './components/CompletionScreen';
import { ProgressBar } from './components/ProgressBar';
import { QuestionView } from './components/QuestionView';
import { QuizHeader } from './components/QuizHeader';
import { useQuiz } from './hooks/useQuiz';
import { formatDuration } from './utils/format';
import { formatStepLabel } from './utils/quiz';

export const App = () => {
  const quiz = useQuiz();

  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <div className="flex w-full max-w-lg flex-col gap-6 rounded-lg bg-white p-6 shadow-xl">
        <QuizHeader
          title="Health check"
          stepLabel={formatStepLabel(quiz.step, quiz.total)}
          canGoBack={quiz.canGoBack}
          onBack={quiz.goBack}
        />
        <ProgressBar value={quiz.progress} label="Quiz progress" />
        {quiz.currentQuestion ? (
          <QuestionView
            key={quiz.currentQuestion.id}
            question={quiz.currentQuestion}
            answer={quiz.currentAnswer}
            onAnswer={quiz.answer}
          />
        ) : (
          <CompletionScreen totalTime={formatDuration(quiz.totalTime)} onReset={quiz.reset} />
        )}
      </div>
    </main>
  );
};
