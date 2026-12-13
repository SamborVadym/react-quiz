import type { AnswerHandler } from '../types/common';
import type { TestQuestion } from '../types/testSession';
import { getCountdownClassName } from '../utils/styles';
import { TIME_WARNING_MS } from '../utils/testSession';
import { ProgressBar } from './ProgressBar';

interface TestStepProps {
  question: TestQuestion;
  answer: string | undefined;
  stepLabel: string;
  progress: number;
  answeredLabel: string;
  hintLabel: string;
  countdownLabel: string;
  remainingMs: number;
  isFirst: boolean;
  isLast: boolean;
  canProceed: boolean;
  onSelect: AnswerHandler;
  onBack: () => void;
  onNext: () => void;
  onFinish: () => void;
}

const navButton =
  'rounded-md px-4 py-2 font-medium disabled:cursor-not-allowed disabled:opacity-50';

export const TestStep = ({
  question,
  answer,
  stepLabel,
  progress,
  answeredLabel,
  hintLabel,
  countdownLabel,
  remainingMs,
  isFirst,
  isLast,
  canProceed,
  onSelect,
  onBack,
  onNext,
  onFinish,
}: TestStepProps) => (
  <>
    <header className="flex items-center justify-between">
      <p className="text-sm text-gray-500">Question {stepLabel}</p>
      <p className={getCountdownClassName(remainingMs, TIME_WARNING_MS)} role="timer" aria-label="Time left">
        {countdownLabel}
      </p>
    </header>
    <ProgressBar value={progress} label={answeredLabel} />
    <section aria-labelledby="test-question-title" className="flex flex-col gap-4">
      <h2 id="test-question-title" className="text-lg font-semibold text-gray-900">
        {question.title}
      </h2>
      <fieldset className="flex flex-col gap-2">
        <legend className="sr-only">{question.title}</legend>
        {question.options.map((option) => (
          <label
            key={option}
            className="flex cursor-pointer items-center gap-3 rounded-md border border-gray-300 px-4 py-2 has-checked:border-blue-500 has-checked:bg-blue-50"
          >
            <input
              type="radio"
              name={question.id}
              value={option}
              checked={answer === option}
              onChange={() => onSelect(option)}
            />
            {option}
          </label>
        ))}
      </fieldset>
    </section>
    <nav className="flex items-center justify-between" aria-label="Test navigation">
      <button type="button" onClick={onBack} disabled={isFirst} className={`${navButton} text-gray-900 hover:bg-gray-100`}>
        Back
      </button>
      <span className="text-sm text-gray-500" aria-live="polite">
        {hintLabel}
      </span>
      {isLast ? (
        <button type="button" onClick={onFinish} disabled={!canProceed} className={`${navButton} bg-green-600 text-white hover:bg-green-700`}>
          Finish test
        </button>
      ) : (
        <button type="button" onClick={onNext} disabled={!canProceed} className={`${navButton} bg-blue-500 text-white hover:bg-blue-600`}>
          Next
        </button>
      )}
    </nav>
  </>
);
