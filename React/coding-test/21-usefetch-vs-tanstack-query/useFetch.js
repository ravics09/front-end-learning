import { useState, useEffect } from "react";

/**
 * A hand-rolled data-fetching hook. This is the "before" — useful to
 * understand the mechanics, but see the README for why TanStack Query is the
 * better default in real apps.
 */
export function useFetch(url, options) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    fetch(url, { ...options, signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then(setData)
      .catch((err) => {
        if (err.name !== "AbortError") setError(err);
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, [url]); // NOTE: `options` object identity changes every render — a real gotcha.

  return { data, loading, error };
}
