# 5. Debounced + Cancelable Search

**Problem:** Optimize the user search so it doesn't fire a request on every keystroke. Use **debounce** to wait until the user stops typing, and make in-flight requests **cancelable** so stale responses don't overwrite fresh ones.

**Concepts tested:** debouncing, `AbortController`, custom hook, race-condition handling.

---

## Solution

### Reusable debounce hook

```jsx
import { useState, useEffect } from "react";

function useDebounce(value, delay = 400) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);   // cancel previous timer on each keystroke
  }, [value, delay]);
  return debounced;
}
```

### Search component

```jsx
import { useState, useEffect } from "react";
import axios from "axios";

export default function DebouncedSearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const debouncedQuery = useDebounce(query, 400);

  useEffect(() => {
    if (!debouncedQuery.trim()) {
      setResults([]);
      return;
    }
    const controller = new AbortController();
    setLoading(true);

    axios
      .get(`https://jsonplaceholder.typicode.com/users?username_like=${debouncedQuery}`, {
        signal: controller.signal,
      })
      .then((res) => setResults(res.data))
      .catch((err) => {
        if (!axios.isCancel(err)) console.error(err);
      })
      .finally(() => setLoading(false));

    return () => controller.abort();   // cancel stale request when query changes
  }, [debouncedQuery]);

  return (
    <div>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search users..."
      />
      {loading && <span>Searching...</span>}
      <ul>
        {results.map((u) => (
          <li key={u.id}>{u.username}</li>
        ))}
      </ul>
    </div>
  );
}
```

## Key points to mention

- **Debounce** = wait N ms after the last keystroke before acting. Implemented by clearing the previous `setTimeout` on each change.
- **Cancelable** = abort the previous request when a new one starts (or on unmount). This solves the **race condition** where a slow earlier response arrives after a faster later one and overwrites correct results.
- Together they cut network calls dramatically and keep results consistent.
- Reset results when the query is empty.

## Debounce vs Throttle (likely follow-up)

- **Debounce**: run once after activity *stops* (search-as-you-type).
- **Throttle**: run at most once per interval *during* activity (scroll/resize handlers).
