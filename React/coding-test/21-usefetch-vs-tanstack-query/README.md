# 21. Data Fetching: `useFetch` vs TanStack Query

**Problem:** "Write a reusable data-fetching hook." A common interview ask — but the *senior* answer explains why you usually shouldn't hand-roll one.

## Files
- [`useFetch.js`](./useFetch.js) — the hand-rolled hook (the "before").
- [`TanStackVersion.jsx`](./TanStackVersion.jsx) — the same feature with TanStack Query (the "after").

## What a custom `useFetch` is missing
A naive hook handles loading/error/abort, but real apps need much more, and re-implementing it is where bugs live:

| Concern | `useFetch` | TanStack Query |
|--------|:----------:|:--------------:|
| Caching across components | ✗ | ✓ (by query key) |
| Request **deduping** | ✗ | ✓ |
| Background refetch / freshness | ✗ | ✓ (`staleTime`) |
| Retries with backoff | ✗ | ✓ |
| Pagination / infinite scroll | manual | ✓ (`useInfiniteQuery`) |
| Cancellation of stale requests | manual | ✓ (`signal`) |
| Mutations + cache invalidation | ✗ | ✓ |
| Devtools | ✗ | ✓ |

There's also a **real bug** in the simple hook: `options` is an object whose identity changes every render, so putting it in the dependency array would cause an infinite loop — the kind of subtle issue a library sidesteps.

## Key point to mention
- Writing `useFetch` shows you understand the mechanics (effects, abort, state). But in production you reach for **TanStack Query / SWR** so you don't reinvent caching, deduping, and invalidation. Say both — the interviewer wants to see the reasoning, then the pragmatic choice.
