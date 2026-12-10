import type { ChoiceQuestion as ChoiceQuestionData } from '../data/questions';

interface ChoiceQuestionProps {
  question: ChoiceQuestionData;
  selected: string | undefined;
  onAnswer: (value: string) => void;
}

export const ChoiceQuestion = ({ question, selected, onAnswer }: ChoiceQuestionProps) => (
  <div className="flex justify-center gap-4">
    {question.options.map((option) => (
      <button
        key={option}
        type="button"
        aria-pressed={selected === option}
        onClick={() => onAnswer(option)}
        className={`min-w-28 rounded-md border px-4 py-2 font-medium transition-colors ${
          selected === option
            ? 'border-blue-500 bg-blue-500 text-white'
            : 'border-gray-300 bg-white text-gray-900 hover:bg-gray-50'
        }`}
      >
        {option}
      </button>
    ))}
  </div>
);
