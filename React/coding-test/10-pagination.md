# 10. Pagination Component

**Problem:** Build a pagination component that fetches and displays data from an API page by page.

**Concepts tested:** paged fetching, page state, `useEffect` dependency on page, disabling controls at boundaries.

---

## Solution

```jsx
import { useState, useEffect } from "react";
import axios from "axios";

const LIMIT = 10;

export default function PaginatedList() {
  const [page, setPage] = useState(1);
  const [items, setItems] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);

    axios
      .get(`https://jsonplaceholder.typicode.com/posts`, {
        params: { _page: page, _limit: LIMIT },
        signal: controller.signal,
      })
      .then((res) => {
        setItems(res.data);
        const total = Number(res.headers["x-total-count"]) || 100;
        setTotalPages(Math.ceil(total / LIMIT));
      })
      .catch((err) => {
        if (!axios.isCancel(err)) console.error(err);
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, [page]);

  return (
    <div>
      {loading ? <p>Loading...</p> : (
        <ul>
          {items.map((it) => (
            <li key={it.id}>{it.title}</li>
          ))}
        </ul>
      )}

      <div>
        <button onClick={() => setPage((p) => p - 1)} disabled={page === 1}>
          Prev
        </button>
        <span> Page {page} of {totalPages} </span>
        <button
          onClick={() => setPage((p) => p + 1)}
          disabled={page === totalPages}
        >
          Next
        </button>
      </div>

      {/* Numbered buttons */}
      <div>
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
          <button
            key={n}
            onClick={() => setPage(n)}
            aria-current={n === page ? "page" : undefined}
            disabled={n === page}
          >
            {n}
          </button>
        ))}
      </div>
    </div>
  );
}
```

## Key points to mention

- **Page number** drives everything; the effect refetches whenever `page` changes (`[page]` dependency).
- Read the total count from the API (here the `x-total-count` header) to compute `totalPages`.
- **Disable** Prev on page 1 and Next on the last page — a classic boundary edge case.
- Cancel stale requests when the user clicks quickly.

## Common follow-ups

- Show a windowed range of page numbers with `...` for large totals.
- Client-side pagination (slice a local array) vs server-side (query params) — know both.
- Keep the current page in the URL (`?page=2`) for shareable links.
