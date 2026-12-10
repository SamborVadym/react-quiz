import type { AttemptRow } from '../utils/history';
import type { ProfileEntry } from '../utils/quiz';
import type { TestResult } from '../utils/testSession';
import { AttemptHistory } from './AttemptHistory';
import { ResultList } from './ResultList';

interface TestResultsProps {
  name: string;
  profile: ProfileEntry[];
  result: TestResult;
  timedOut: boolean;
  timeSpentLabel: string;
  attempts: AttemptRow[];
  onRestart: () => void;
}

export const TestResults = ({
  name,
  profile,
  result,
  timedOut,
  timeSpentLabel,
  attempts,
  onRestart,
}: TestResultsProps) => (
  <div className="flex flex-col gap-6">
    <section className="flex flex-col items-center gap-1 text-center">
      <h1 className="text-xl font-semibold text-gray-900">{name}</h1>
      <p className="text-3xl font-bold text-gray-900">
        {result.correct} / {result.total} <span className="text-lg text-gray-500">({result.percent}%)</span>
      </p>
      <p className="text-gray-600">
        Correct: {result.correct} · Wrong: {result.incorrect}
        {result.unanswered > 0 && ` (${result.unanswered} unanswered)`}
      </p>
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

    <button
      type="button"
      onClick={onRestart}
      className="self-center rounded-md bg-red-500 px-4 py-2 font-medium text-white hover:bg-red-600"
    >
      Start over
    </button>
  </div>
);
