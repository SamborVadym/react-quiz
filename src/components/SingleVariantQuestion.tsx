import type { AnswerHandler } from '../types/common';
import type { SingleVariantQuestion as SingleVariantQuestionData } from '../types/quiz';
import { useOptionDraft } from '../hooks/useOptionDraft';
import { NextButton } from './NextButton';

interface SingleVariantQuestionProps {
  question: SingleVariantQuestionData;
  initialValue: string | undefined;
  onAnswer: AnswerHandler;
}

export const SingleVariantQuestion = ({ question, initialValue, onAnswer }: SingleVariantQuestionProps) => {
  const { selected, select, canSubmit, handleSubmit } = useOptionDraft(initialValue, onAnswer);

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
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
              checked={selected === option}
              onChange={() => select(option)}
            />
            {option}
          </label>
        ))}
      </fieldset>
      <NextButton disabled={!canSubmit} />
    </form>
  );
};
