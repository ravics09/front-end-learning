# 11. Infinite Scroll Image Gallery + Lazy Loading

**Problem:** Load more images as the user scrolls, with lazy loading for performance.

**Optimized approach:** **TanStack Query's `useInfiniteQuery`** manages the pages, cursor, and loading flags; an **`IntersectionObserver`** hook triggers the next page; native **`loading="lazy"`** defers offscreen image downloads.

## Files
- [`api.js`](./api.js) — `fetchImages(page)`.
- [`InfiniteGallery.jsx`](./InfiniteGallery.jsx) — `useInfiniteQuery` + sentinel.
- [`useIntersectionObserver.js`](./useIntersectionObserver.js) — reusable observer hook.

## Why `useInfiniteQuery` is the right tool
- It stores **pages** (`data.pages`) and the **next-page cursor** for you; `getNextPageParam` decides when to stop (`undefined` = no more pages).
- Exposes `fetchNextPage`, `hasNextPage`, `isFetchingNextPage` — no manual page/loading state.
- Deduping + caching + cancellation come for free, and it guards against duplicate/concurrent page loads.

## Key points to mention
- **IntersectionObserver** beats `scroll` listeners (which fire constantly); `rootMargin` pre-loads slightly before the sentinel is visible.
- The observer is **paused** (`enabled`) while a page is loading or there are no more pages, preventing duplicate fetches.
- `loading="lazy"` + fixed `width`/`height` prevents layout shift.
- Flatten pages with `data.pages.flatMap(...)` for rendering.
