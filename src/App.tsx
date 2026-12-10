import { Card } from './components/Card';
import { ProfileStep } from './components/ProfileStep';
import { TestIntro } from './components/TestIntro';
import { TestResults } from './components/TestResults';
import { TestStep } from './components/TestStep';
import { useQuizFlow } from './hooks/useQuizFlow';

export const App = () => {
  const flow = useQuizFlow();
  const { quiz, test } = flow;

  return (
    <Card>
      {flow.stage === 'profile' && quiz.currentQuestion && (
        <ProfileStep
          question={quiz.currentQuestion}
          answer={quiz.currentAnswer}
          stepLabel={quiz.stepLabel}
          progress={quiz.progress}
          canGoBack={quiz.canGoBack}
          onBack={quiz.goBack}
          onAnswer={quiz.answer}
        />
      )}
      {flow.stage === 'intro' && (
        <TestIntro
          name={flow.name}
          title={test.title}
          questionCount={test.total}
          poolSize={test.poolSize}
          timeLimitLabel={test.timeLimitLabel}
          onStart={test.start}
        />
      )}
      {flow.stage === 'test' && test.currentQuestion && (
        <TestStep
          question={test.currentQuestion}
          answer={test.currentAnswer}
          stepLabel={test.stepLabel}
          progress={test.progress}
          answeredLabel={test.answeredLabel}
          countdownLabel={test.countdownLabel}
          remainingMs={test.remainingMs}
          isFirst={test.isFirst}
          isLast={test.isLast}
          canProceed={test.canProceed}
          onSelect={test.select}
          onBack={test.back}
          onNext={test.next}
          onFinish={test.finish}
        />
      )}
      {flow.stage === 'results' && (
        <TestResults
          name={flow.name}
          profile={flow.profile}
          result={flow.result}
          timedOut={flow.timedOut}
          timeSpentLabel={flow.timeSpentLabel}
          attempts={flow.attemptRows}
          setCode={flow.setCode}
          onRetry={flow.retry}
          onNewTest={flow.newTest}
          onRestart={flow.restart}
        />
      )}
    </Card>
  );
};
