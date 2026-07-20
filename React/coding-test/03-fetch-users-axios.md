# 3. Fetch Users List (axios)

**Problem:** Fetch a list of users from an API using the axios library and display them.

**Concepts tested:** data fetching, loading/error/empty states, `useEffect`, cleanup.

---

## Solution

```jsx
import { useState, useEffect } from "react";
import axios from "axios";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    axios
      .get("https://jsonplaceholder.typicode.com/users", {
        signal: controller.signal,
      })
      .then((res) => setUsers(res.data))
      .catch((err) => {
        if (!axios.isCancel(err)) setError("Failed to load users.");
      })
      .finally(() => setLoading(false));

    return () => controller.abort();   // cancel on unmount
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p role="alert">{error}</p>;
  if (users.length === 0) return <p>No users found.</p>;

  return (
    <ul>
      {users.map((u) => (
        <li key={u.id}>{u.name} — {u.email}</li>
      ))}
    </ul>
  );
}
```

## Key points to mention

- Track **three states**: `loading`, `error`, and `data`. Interviewers look for the unhappy paths.
- Use `AbortController` + `controller.abort()` in cleanup to cancel the request if the component unmounts (prevents "set state on unmounted component").
- `axios` auto-parses JSON and rejects on HTTP error status, unlike `fetch` (which needs a manual `res.ok` check).
- Empty `[]` dependency array → fetch once on mount.

## Common follow-ups

- Add a retry button.
- Extract into a reusable `useFetch` hook (see challenge 21).
- Add a search or sort on the results (challenges 4 & 6).
