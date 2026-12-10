import { useEffect, useState } from 'react';
import { getRemainingMs } from '../utils/testSession';

const TICK_MS = 250;

/**
 * Counts down to `deadline` and calls `onExpire` once the time is over.
 * Returns the remaining milliseconds, or null when there is no deadline.
 */
export const useCountdown = (
  deadline: number | null,
  onExpire: () => void,
  now: () => number = Date.now,
): number | null => {
  const [current, setCurrent] = useState(now);

  useEffect(() => {
    if (deadline === null) {
      return undefined;
    }

    const tick = () => setCurrent(now());
    tick();
    const id = setInterval(tick, TICK_MS);

    return () => clearInterval(id);
  }, [deadline, now]);

  const remaining = deadline === null ? null : getRemainingMs(deadline, current);

  useEffect(() => {
    if (remaining === 0) {
      onExpire();
    }
  }, [remaining, onExpire]);

  return remaining;
};
