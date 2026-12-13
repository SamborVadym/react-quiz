import { useState, type FormEvent } from 'react';
import type { AnswerHandler } from '../types/common';

/** Keeps a selected option until the user confirms it, so a previous answer can be kept after going back. */
export const useOptionDraft = (
  initialValue: string | undefined,
  onSubmit: AnswerHandler,
) => {
  const [selected, setSelected] = useState(initialValue);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (selected !== undefined) {
      onSubmit(selected);
    }
  };

  return { selected, select: setSelected, canSubmit: selected !== undefined, handleSubmit };
};
