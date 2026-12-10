import { useState, type ChangeEvent, type FormEvent } from 'react';

export const useTextAnswer = (initialValue: string, onSubmit: (value: string) => void) => {
  const [value, setValue] = useState(initialValue);
  const trimmed = value.trim();

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setValue(event.target.value);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (trimmed) {
      onSubmit(trimmed);
    }
  };

  return { value, canSubmit: trimmed.length > 0, handleChange, handleSubmit };
};
