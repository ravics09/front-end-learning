# 06. Sort Users (Ascending / Descending)

**Problem:** Fetch users, display usernames, and provide buttons to sort ascending / descending.

**Optimized approach:** Fetch with **TanStack Query**; keep only the **sort order** in state; compute the sorted list as **derived state** with `useMemo`.

## Files
- [`api.js`](./api.js) — `fetchUsers` query function.
- [`SortableUsers.jsx`](./SortableUsers.jsx) — query + `useMemo` sort.

## Key points to mention
- `Array.prototype.sort()` **mutates in place** — always copy (`[...users]`) so you don't mutate the array TanStack Query has cached.
- Store only `order`; the sorted array is **derived**, recomputed via `useMemo` only when `users` or `order` changes.
- Use `localeCompare` for correct, locale-aware string ordering.

## Follow-ups
- Single toggle button; sort by a chosen field; combine with search (04).
