import type { AttemptRow } from '../utils/history';
import type { ProfileEntry } from '../utils/quiz';
import type { TestResult } from '../utils/testSession';
import { useFocusOnMount } from '../hooks/useFocusOnMount';
import { AttemptHistory } from './AttemptHistory';
import { ResultList } from './ResultList';

interface TestResultsProps {
  name: string;
  profile: ProfileEntry[];
  result: TestResult;
  timedOut: boolean;
  timeSpentLabel: string;
  attempts: AttemptRow[];
  setCode: string;
  onRetry: () => void;
  onNewTest: () => void;
  onRestart: () => void;
}

export const TestResults = ({
  name,
  profile,
  result,
  timedOut,
  timeSpentLabel,
  attempts,
  setCode,
  onRetry,
  onNewTest,
  onRestart,
}: TestResultsProps) => {
  const headingRef = useFocusOnMount<HTMLHeadingElement>();

  return (
    <div className="flex flex-col gap-6">
      <section className="flex flex-col items-center gap-1 text-center">
        <h1 ref={headingRef} tabIndex={-1} className="text-xl font-semibold break-words text-gray-900 outline-none">
          {name}
        </h1>
        <p className="text-3xl font-bold text-gray-900">
          {result.correct} / {result.total} <span className="text-lg text-gray-500">({result.percent}%)</span>
        </p>
        <p className="text-gray-600">
          Correct: {result.correct} · Wrong: {result.incorrect}
          {result.unanswered > 0 && ` (${result.unanswered} unanswered)`}
        </p>
        <p className="text-xs text-gray-500">Question set #{setCode}</p>
        <p className={timedOut ? 'font-medium text-red-600' : 'text-gray-600'}>
          {timedOut ? `Time's up! Time spent: ${timeSpentLabel}` : `Finished in ${timeSpentLabel}`}
        </p>
      </section>

      <section aria-labelledby="profile-title">
        <h2 id="profile-title" className="mb-2 text-base font-semibold text-gray-900">
          Questionnaire
        </h2>
        <dl className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
          {profile.map(({ label, value }) => (
            <div key={label} className="contents">
              <dt className="text-gray-500">{label}</dt>
              <dd className="text-gray-900">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <ResultList items={result.items} />
      <AttemptHistory rows={attempts} />

      <section aria-labelledby="next-attempt-title" className="flex flex-col items-center gap-3 text-center">
        <div>
          <h2 id="next-attempt-title" className="text-base font-semibold text-gray-900">
            Try again as {name}
          </h2>
          <p className="text-sm text-gray-600">Your questionnaire answers are kept, so the test starts right away.</p>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={onNewTest}
            className="rounded-md bg-blue-500 px-4 py-2 font-medium text-white hover:bg-blue-600"
          >
            New questions
          </button>
          <button
            type="button"
            onClick={onRetry}
            className="rounded-md border border-blue-500 px-4 py-2 font-medium text-blue-600 hover:bg-blue-50"
          >
            Same questions again
          </button>
        </div>
        <p className="text-sm text-gray-600">
          Not {name}?{' '}
          <button type="button" onClick={onRestart} className="font-medium text-blue-600 underline hover:text-blue-700">
            Start as a new participant
          </button>
        </p>
      </section>
    </div>
  );
};
