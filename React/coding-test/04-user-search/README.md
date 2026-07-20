# 04. User Search Bar

**Problem:** Fetch users, display usernames, and filter them with a search bar.

**Optimized approach:** Fetch once with **TanStack Query**, then filter **client-side** because the dataset is small and cached. The filtered list is **derived state** (`useMemo`), never duplicated in `useState`.

## Files
- [`api.js`](./api.js) — `fetchUsers` query function.
- [`UserSearch.jsx`](./UserSearch.jsx) — query + memoised client-side filter.

## Key points to mention
- **Don't store the filtered array in state** — it's derived from `users` + `query`. Storing it creates two sources of truth and sync bugs.
- Filtering locally avoids a network request per keystroke; the data is already cached by Query under `["users"]`.
- Normalise case on both sides for a friendly search.
- **When to search server-side instead:** if the dataset is large or you can't load it all, debounce the input and query the server — that's challenge [05](../05-debounced-search).

## Follow-ups
- Highlight the matched substring; search across multiple fields.
