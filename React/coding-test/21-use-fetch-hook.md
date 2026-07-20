# 21. `useFetch` Custom Hook

**Problem:** Extract data fetching into a reusable custom hook that returns `{ data, loading, error }` and cancels stale requests.

**Concepts tested:** custom hooks, generic reuse, `AbortController`, dependency handling.

---

## Solution

```jsx
import { useState, useEffect } from "react";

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
  }, [url]); // re-run when the URL changes

  return { data, loading, error };
}
```

### Usage

```jsx
function Users() {
  const { data, loading, error } = useFetch("https://jsonplaceholder.typicode.com/users");
  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;
  return <ul>{data.map((u) => <li key={u.id}>{u.name}</li>)}</ul>;
}
```

## Key points to mention

- Encapsulating fetch logic in a hook removes repetition and keeps components declarative.
- Manually check **`res.ok`** with `fetch` (it doesn't reject on 4xx/5xx).
- **Abort** stale requests when the URL changes or the component unmounts.
- Note the limitation: this is a teaching example — real apps should prefer **React Query / SWR** for caching, retries, and dedupe. Be ready to say why.
