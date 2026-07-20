import { useState } from "react";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { useDebounce } from "../shared/useDebounce";
import { searchUsers } from "./api";

export default function DebouncedSearch() {
  const [term, setTerm] = useState("");
  const debouncedTerm = useDebounce(term, 400);

  const { data: results = [], isFetching, isError } = useQuery({
    queryKey: ["users", "search", debouncedTerm],
    queryFn: ({ signal }) => searchUsers(debouncedTerm, { signal }),
    enabled: debouncedTerm.trim().length > 0, // don't fetch on empty input
    placeholderData: keepPreviousData,        // keep old results while typing
  });

  return (
    <div>
      <input
        value={term}
        onChange={(e) => setTerm(e.target.value)}
        placeholder="Search users…"
        aria-label="Search users"
      />
      {isFetching && <span aria-live="polite"> Searching…</span>}
      {isError && <p role="alert">Search failed.</p>}

      <ul>
        {results.map((u) => (
          <li key={u.id}>{u.username}</li>
        ))}
      </ul>
    </div>
  );
}
