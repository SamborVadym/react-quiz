import { useState, type ChangeEvent, type FormEvent } from 'react';
import { normalizeTextAnswer } from '../utils/format';

export const useTextAnswer = (initialValue: string, onSubmit: (value: string) => void) => {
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
