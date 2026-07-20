import { useState } from "react";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { fetchPosts, PAGE_SIZE } from "./api";

export default function PaginatedList() {
  const [page, setPage] = useState(1);

  const { data, isPending, isError, isFetching, isPlaceholderData } = useQuery({
    queryKey: ["posts", page],
    queryFn: ({ signal }) => fetchPosts(page, { signal }),
    placeholderData: keepPreviousData, // keep current page visible while next loads
  });

  if (isPending) return <p>Loading…</p>;
  if (isError) return <p role="alert">Failed to load.</p>;

  const totalPages = Math.ceil(data.total / PAGE_SIZE);

  return (
    <div>
      {isFetching && <span aria-live="polite">Updating…</span>}

      <ul>
        {data.rows.map((it) => (
          <li key={it.id}>{it.title}</li>
        ))}
      </ul>

      <div>
        <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}>
          Prev
        </button>
        <span> Page {page} of {totalPages} </span>
        <button
          // While showing placeholder (previous) data, don't let the user
          // jump ahead past the real last page.
          onClick={() => setPage((p) => (isPlaceholderData ? p : Math.min(totalPages, p + 1)))}
          disabled={page >= totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
}
