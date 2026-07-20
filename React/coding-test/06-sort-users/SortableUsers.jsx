import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchUsers } from "./api";

export default function SortableUsers() {
  const [order, setOrder] = useState("asc"); // "asc" | "desc"

  const { data: users = [], isPending, isError } = useQuery({
    queryKey: ["users"],
    queryFn: fetchUsers,
  });

  // Sorting is derived from (users, order). Copy before sorting so we never
  // mutate the cached array that TanStack Query owns.
  const sorted = useMemo(() => {
    return [...users].sort((a, b) => {
      const cmp = a.username.localeCompare(b.username);
      return order === "asc" ? cmp : -cmp;
    });
  }, [users, order]);

  if (isPending) return <p>Loading…</p>;
  if (isError) return <p role="alert">Failed to load users.</p>;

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
