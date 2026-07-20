# 4. User Search Bar

**Problem:** Fetch user details, display usernames, and implement a search bar that filters by username.

**Concepts tested:** controlled input, **derived state** (filter during render, don't store filtered list), case-insensitive matching.

---

## Solution

```jsx
import { useState, useEffect } from "react";
import axios from "axios";

export default function UserSearch() {
  const [users, setUsers] = useState([]);
  const [query, setQuery] = useState("");

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((res) => setUsers(res.data));
  }, []);

  // Derived, not stored in state — recomputed each render.
  const filtered = users.filter((u) =>
    u.username.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <div>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search by username..."
        aria-label="Search users"
      />

      {filtered.length === 0 ? (
        <p>No matching users.</p>
      ) : (
        <ul>
          {filtered.map((u) => (
            <li key={u.id}>{u.username}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
```

## Key points to mention

- **Don't store the filtered array in state** — it's *derived* from `users` + `query`. Storing it creates two sources of truth and sync bugs. Compute it during render.
- Normalize case with `toLowerCase()` on both sides for a friendly search.
- Show an **empty state** when nothing matches.

## Common follow-ups

- Debounce the input for large lists / API-side search (challenge 5).
- Highlight the matching substring.
- Search across multiple fields (name, email, username).
