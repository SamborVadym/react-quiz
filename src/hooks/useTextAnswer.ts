import { useState, type ChangeEvent, type FormEvent } from 'react';
import type { AnswerHandler } from '../types/common';
import { normalizeTextAnswer } from '../utils/format';

export const useTextAnswer = (initialValue: string, onSubmit: AnswerHandler) => {
  const [value, setValue] = useState(initialValue);
  const answer = normalizeTextAnswer(value);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setValue(event.target.value);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (answer) {
      onSubmit(answer);
    }
  };

  return { value, canSubmit: answer.length > 0, handleChange, handleSubmit };
};
