import { useEffect, useRef } from 'react';

/**
 * Moves focus to the element when it appears, so keyboard and screen-reader users are not left on a
 * removed button after the step changes. Give the element `tabIndex={-1}`.
 */
export const useFocusOnMount = <T extends HTMLElement>() => {
  const ref = useRef<T>(null);

  useEffect(() => {
    ref.current?.focus();
  }, []);

  return ref;
};
