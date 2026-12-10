import { useState, type FormEvent } from 'react';

/** Keeps a selected option until the user confirms it, so a previous answer can be kept after going back. */
export const useOptionDraft = (
  initialValue: string | undefined,
  onSubmit: (value: string) => void,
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
