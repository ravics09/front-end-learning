# 6. Sort Users (Ascending / Descending)

**Problem:** Fetch users and display usernames. Provide two buttons to sort usernames in ascending and descending order.

**Concepts tested:** sorting immutably, derived state with `useMemo`, `localeCompare`.

---

## Solution

```jsx
import { useState, useEffect, useMemo } from "react";
import axios from "axios";

export default function SortableUsers() {
  const [users, setUsers] = useState([]);
  const [order, setOrder] = useState("asc"); // "asc" | "desc"

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((res) => setUsers(res.data));
  }, []);

  const sorted = useMemo(() => {
    // copy first — never mutate state or props with .sort()
    return [...users].sort((a, b) => {
      const cmp = a.username.localeCompare(b.username);
      return order === "asc" ? cmp : -cmp;
    });
  }, [users, order]);

  return (
    <div>
      <button onClick={() => setOrder("asc")} disabled={order === "asc"}>
        Sort A → Z
      </button>
      <button onClick={() => setOrder("desc")} disabled={order === "desc"}>
        Sort Z → A
      </button>

      <ul>
        {sorted.map((u) => (
          <li key={u.id}>{u.username}</li>
        ))}
      </ul>
    </div>
  );
}
```

## Key points to mention

- `Array.prototype.sort()` **mutates in place** — always spread into a new array (`[...users]`) so you don't mutate state.
- Store only the **sort order** in state; the sorted list is **derived** via `useMemo` so it recomputes only when `users` or `order` changes.
- Use `localeCompare` for correct, locale-aware string comparison (handles case and accents better than `<`/`>`).

## Common follow-ups

- Single toggle button that flips order.
- Sort by multiple columns / a chosen field.
- Combine with the search filter from challenge 4.
