# 05. Debounced + Cancelable Search

**Problem:** Optimize server-side search so it doesn't fire a request per keystroke, and make stale requests cancelable so old responses can't overwrite newer ones.

**Optimized approach:** `useDebounce` to wait until typing pauses + **TanStack Query** for fetching, caching, and **automatic request cancellation** via the `AbortSignal`.

## Files
- [`api.js`](./api.js) — `searchUsers(term, { signal })`, forwarding the signal to axios.
- [`DebouncedSearch.jsx`](./DebouncedSearch.jsx) — debounce + `useQuery`.
- Reuses [`../shared/useDebounce`](../shared/useDebounce.js).

## How the two techniques combine
- **Debounce** (`useDebounce`, 400 ms) — the debounced term is part of the **query key**, so a new query only starts once the user pauses. Fewer requests.
- **Cancelable** — when the debounced term changes, Query cancels the previous request (it forwards `signal` to axios). This fixes the **race condition** where a slower earlier response lands after a faster later one.
- **`enabled`** — skips the query entirely while the input is empty.
- **`placeholderData: keepPreviousData`** — keeps the previous results visible while the next search loads, so the list doesn't flash empty.

## Key points to mention
- Putting the search term in the **query key** means each term is cached independently — retyping a previous search is instant.
- Debounce reduces request *count*; cancellation guarantees *correctness*.

## Debounce vs Throttle (likely follow-up)
- **Debounce**: run once after activity stops (search-as-you-type).
- **Throttle**: run at most once per interval during activity (scroll/resize).
