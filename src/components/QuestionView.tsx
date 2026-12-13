import type { AnswerHandler } from '../types/common';
import type { Question } from '../types/quiz';
import { useFocusOnMount } from '../hooks/useFocusOnMount';
import { ChoiceQuestion } from './ChoiceQuestion';
import { SingleVariantQuestion } from './SingleVariantQuestion';
import { TextQuestion } from './TextQuestion';

interface QuestionViewProps {
  question: Question;
  answer: string | undefined;
  onAnswer: AnswerHandler;
}

const QuestionBody = ({ question, answer, onAnswer }: QuestionViewProps) => {
  switch (question.type) {
    case 'choice':
      return <ChoiceQuestion question={question} selected={answer} onAnswer={onAnswer} />;
    case 'single-variant':
      return <SingleVariantQuestion question={question} initialValue={answer} onAnswer={onAnswer} />;
    case 'text':
      return <TextQuestion question={question} initialValue={answer} onAnswer={onAnswer} />;
  }
};

export const QuestionView = (props: QuestionViewProps) => {
  const titleRef = useFocusOnMount<HTMLHeadingElement>();

  return (
    <section aria-labelledby="question-title" className="flex flex-col gap-4">
      <div>
        <h2 id="question-title" ref={titleRef} tabIndex={-1} className="text-lg font-semibold text-gray-900 outline-none">
          {props.question.title}
        </h2>
        {props.question.hint && <p className="text-sm text-gray-500">{props.question.hint}</p>}
      </div>
      <QuestionBody {...props} />
    </section>
  );
};
