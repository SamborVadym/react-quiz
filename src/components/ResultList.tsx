import { getResultItemClassName } from '../utils/styles';
import type { TestResultItem } from '../utils/testSession';

interface ResultListProps {
  items: TestResultItem[];
}

export const ResultList = ({ items }: ResultListProps) => (
  <section aria-labelledby="answers-title">
    <h2 id="answers-title" className="mb-2 text-base font-semibold text-gray-900">
      Answers
    </h2>
    <ol className="flex flex-col gap-2">
      {items.map((item, index) => (
        <li key={item.id} className={getResultItemClassName(item.isCorrect)}>
          <p className="font-medium text-gray-900">
            {index + 1}. {item.title}
          </p>
          <p className="text-sm">
            <span className="text-gray-500">Your answer: </span>
            {item.answer ?? <em>no answer</em>} {item.isCorrect ? '✓' : '✗'}
          </p>
          {!item.isCorrect && (
            <p className="text-sm">
              <span className="text-gray-500">Correct answer: </span>
              {item.correct}
            </p>
          )}
        </li>
      ))}
    </ol>
  </section>
);
