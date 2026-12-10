import { useCallback, useMemo, useState } from 'react';
import { addAttempt, HISTORY_STORAGE_KEY, isAttemptList, sortAttempts, type Attempt } from '../utils/history';
import { loadFromStorage, saveToStorage } from '../utils/storage';

const emptyHistory: Attempt[] = [];

/** Finished attempts kept in localStorage, so they are visible only in this browser. */
export const useAttemptHistory = (storage: Storage = localStorage) => {
  const [attempts, setAttempts] = useState(() =>
    loadFromStorage(storage, HISTORY_STORAGE_KEY, isAttemptList, emptyHistory),
  );

  const record = useCallback(
    (attempt: Attempt) => {
      setAttempts((previous) => {
        const next = addAttempt(previous, attempt);
        saveToStorage(storage, HISTORY_STORAGE_KEY, next);
        return next;
      });
    },
    [storage],
  );

  const ranked = useMemo(() => sortAttempts(attempts), [attempts]);

  return { attempts: ranked, record };
};
