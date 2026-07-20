import { useEffect, useRef } from "react";

/**
 * Calls `onIntersect` whenever the returned ref element scrolls into view.
 * `enabled` lets the caller pause observation (e.g. while a fetch is in
 * flight or there are no more pages).
 */
export function useIntersectionObserver(onIntersect, enabled = true) {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || !enabled) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) onIntersect();
      },
      { rootMargin: "200px" } // start loading a bit before the sentinel is visible
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [onIntersect, enabled]);

  return ref;
}
