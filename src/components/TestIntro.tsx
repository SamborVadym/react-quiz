import { useFocusOnMount } from '../hooks/useFocusOnMount';

interface TestIntroProps {
  name: string;
  title: string;
  questionCount: number;
  poolSize: number;
  timeLimitLabel: string;
  onStart: () => void;
}

export const TestIntro = ({ name, title, questionCount, poolSize, timeLimitLabel, onStart }: TestIntroProps) => {
  const headingRef = useFocusOnMount<HTMLHeadingElement>();

  return (
    <section className="flex flex-col items-center gap-3 text-center">
      <h1 ref={headingRef} tabIndex={-1} className="text-xl font-semibold break-words text-gray-900 outline-none">
        Thanks, {name}!
      </h1>
      <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
      <ul className="list-inside list-disc text-left text-gray-600">
        <li>
          {questionCount} random questions from a pool of {poolSize}, one correct answer each
        </li>
        <li>{timeLimitLabel} for the whole test; the timer starts when you press Start</li>
        <li>When the time is up the test finishes automatically, and unanswered questions count as wrong</li>
      </ul>
      <button
        type="button"
        onClick={onStart}
        className="mt-2 rounded-md bg-blue-500 px-6 py-2 font-medium text-white hover:bg-blue-600"
      >
        Start test
      </button>
    </section>
  );
};
