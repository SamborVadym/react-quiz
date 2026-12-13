import type { AnswerHandler } from '../types/common';
import type { TextQuestion as TextQuestionData } from '../types/quiz';
import { useTextAnswer } from '../hooks/useTextAnswer';
import { getAnswerInputId } from '../utils/format';
import { NextButton } from './NextButton';

interface TextQuestionProps {
  question: TextQuestionData;
  initialValue: string | undefined;
  onAnswer: AnswerHandler;
}

export const TextQuestion = ({ question, initialValue, onAnswer }: TextQuestionProps) => {
  const { value, canSubmit, handleChange, handleSubmit } = useTextAnswer(initialValue ?? '', onAnswer);
  const inputId = getAnswerInputId(question.id);

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <label htmlFor={inputId} className="sr-only">
        {question.title}
      </label>
      <input
        id={inputId}
        type="text"
        value={value}
        placeholder={question.placeholder}
        maxLength={question.maxLength}
        onChange={handleChange}
        className="rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
      />
      <NextButton disabled={!canSubmit} />
    </form>
  );
};
