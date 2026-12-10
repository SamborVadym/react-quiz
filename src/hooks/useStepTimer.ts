import { useCallback, useEffect, useRef } from 'react';

/**
 * Measures time spent on the current step.
 * `takeElapsed` returns milliseconds since the previous call (or since mount) and restarts the clock.
 */
export const useStepTimer = (now: () => number = Date.now) => {
  const startRef = useRef<number | null>(null);

  useEffect(() => {
    startRef.current = now();
  }, [now]);

  return useCallback(() => {
    const current = now();
    const elapsed = current - (startRef.current ?? current);
    startRef.current = current;
    return elapsed;
  }, [now]);
};
