# 03. Fetch Users List

**Problem:** Fetch a list of users from an API and display them.

**Optimized approach:** Use **TanStack Query** (`useQuery`) instead of a manual `useEffect` + `useState` fetch. You get caching, deduping, retries, background refetch, request cancellation, and `loading`/`error`/`isFetching` states for free.

## Files
- [`api.js`](./api.js) — the query function (`fetchUsers`), forwarding Query's `AbortSignal` to axios.
- [`UserList.jsx`](./UserList.jsx) — the component using `useQuery`.

## Why this is better than the old `useEffect` version
- **No manual state juggling** — `isPending`, `isError`, `error`, `data` come from the hook.
- **Automatic caching & deduping** — the `["users"]` query key is cached; remounting doesn't refetch while data is fresh (`staleTime`), and two components requesting the same key share one request.
- **Automatic cancellation** — forwarding `signal` to axios means superseded/unmounted queries abort themselves; no `AbortController` boilerplate and no "set state on unmounted component" warnings.
- **Built-in retry** and a one-line `refetch()` for the error UI.

## Key points to mention
- The **query key** (`["users"]`) uniquely identifies and caches this data.
- `isPending` = first load with no cached data; `isFetching` = any in-flight fetch (including background refetch).
- Requires the app to be wrapped in `QueryClientProvider` — see [`../shared`](../shared).

## Follow-ups
- Add search (04), sorting (06), or pagination (10) on top of the same query.
