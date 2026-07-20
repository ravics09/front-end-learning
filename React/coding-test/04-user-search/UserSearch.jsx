import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchUsers } from "./api";

export default function UserSearch() {
  const [query, setQuery] = useState("");

  const { data: users = [], isPending, isError } = useQuery({
    queryKey: ["users"],
    queryFn: fetchUsers,
  });

  // Client-side filtering: the full list is small and cached, so we filter
  // locally instead of hitting the server on every keystroke. `filtered`
  // is derived (memoised), never stored in state.
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return users;
    return users.filter((u) => u.username.toLowerCase().includes(q));
  }, [users, query]);

  return (
    <div>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search by username…"
        aria-label="Search users"
      />

      {isPending && <p>Loading…</p>}
      {isError && <p role="alert">Failed to load users.</p>}

      {!isPending && !isError && (
        filtered.length === 0 ? (
          <p>No matching users.</p>
        ) : (
          <ul>
            {filtered.map((u) => (
              <li key={u.id}>{u.username}</li>
            ))}
          </ul>
        )
      )}
    </div>
  );
}
