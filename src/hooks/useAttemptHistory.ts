import { useCallback, useMemo, useState } from 'react';
import { addAttempt, HISTORY_STORAGE_KEY, isAttemptList, sortAttempts } from '../utils/history';
import type { Attempt } from '../types/history';
import { getSessionStorage, loadFromStorage, saveToStorage } from '../utils/storage';

const emptyHistory: Attempt[] = [];

/** Finished attempts kept in sessionStorage, so they last only for this browser tab. */
export const useAttemptHistory = (storage: Storage = getSessionStorage()) => {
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
