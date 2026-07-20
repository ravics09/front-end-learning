# 10. Pagination

**Problem:** Build a pagination component that fetches and displays data page by page from an API.

**Optimized approach:** **TanStack Query** with the page number in the query key and **`placeholderData: keepPreviousData`** so the current page stays on screen (no empty flash) while the next page loads. Each page is cached, so revisiting a page is instant.

## Files
- [`api.js`](./api.js) — `fetchPosts(page)` returning `{ rows, total }`.
- [`PaginatedList.jsx`](./PaginatedList.jsx) — paged `useQuery` + controls.

## Key points to mention
- **Query key `["posts", page]`** — each page cached separately; navigating back is served from cache.
- **`keepPreviousData`** — smooth pagination UX; `isPlaceholderData` tells you the shown data is the old page while the new one loads.
- Compute `totalPages` from the API's total count; **disable** Prev/Next at boundaries.
- Guard "Next" while placeholder data is showing so users can't overshoot the last page.

## Client vs server pagination (follow-up)
- **Server-side** (shown here): query params per page — scales to huge datasets.
- **Client-side**: fetch once, `slice` locally — fine for small lists.
- Keep the page in the URL (`?page=2`) for shareable/back-button-friendly links.
