import type { AnswerHandler } from '../types/common';
import type { ChoiceQuestion as ChoiceQuestionData } from '../types/quiz';
import { getOptionClassName } from '../utils/styles';

interface ChoiceQuestionProps {
  question: ChoiceQuestionData;
  selected: string | undefined;
  onAnswer: AnswerHandler;
}

export const ChoiceQuestion = ({ question, selected, onAnswer }: ChoiceQuestionProps) => (
  <div className="flex justify-center gap-4">
    {question.options.map((option) => (
      <button
        key={option}
        type="button"
        aria-pressed={selected === option}
        onClick={() => onAnswer(option)}
        className={getOptionClassName(selected === option)}
      >
        {option}
      </button>
    ))}
  </div>
);
