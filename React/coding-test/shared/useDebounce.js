import { useState, useEffect } from "react";

/**
 * Returns a debounced copy of `value` that only updates after the value
 * has stopped changing for `delay` ms. Useful for search-as-you-type so
 * you don't fire an effect / request on every keystroke.
 *
 * @template T
 * @param {T} value - the fast-changing value (e.g. an input's text)
 * @param {number} delay - debounce delay in milliseconds
 * @returns {T} the debounced value
 */
export function useDebounce(value, delay = 400) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    // Clear the pending timer whenever `value` changes before `delay`
    // elapses. This is what actually produces the debounce behaviour.
    return () => clearTimeout(id);
  }, [value, delay]);

  return debounced;
}
