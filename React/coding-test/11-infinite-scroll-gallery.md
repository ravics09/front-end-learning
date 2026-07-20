# 11. Infinite Scroll Image Gallery + Lazy Loading

**Problem:** Build an image gallery that loads more images as the user scrolls down. Implement lazy loading for performance.

**Concepts tested:** `IntersectionObserver`, appending paged data, native lazy loading, cleanup.

---

## Solution

```jsx
import { useState, useEffect, useRef, useCallback } from "react";

export default function InfiniteGallery() {
  const [images, setImages] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const sentinelRef = useRef(null);

  // Fetch a page and append
  useEffect(() => {
    setLoading(true);
    fetch(`https://picsum.photos/v2/list?page=${page}&limit=12`)
      .then((r) => r.json())
      .then((data) => setImages((prev) => [...prev, ...data]))
      .finally(() => setLoading(false));
  }, [page]);

  // Observe a sentinel div at the bottom of the list
  const observer = useRef(null);
  const lastItemRef = useCallback(
    (node) => {
      if (loading) return;
      if (observer.current) observer.current.disconnect();
      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
          setPage((p) => p + 1);           // load next page when sentinel visible
        }
      });
      if (node) observer.current.observe(node);
    },
    [loading]
  );

  return (
    <div className="gallery">
      {images.map((img, i) => {
        const isLast = i === images.length - 1;
        return (
          <img
            key={img.id + "-" + i}
            ref={isLast ? lastItemRef : null}
            src={`https://picsum.photos/id/${img.id}/300/200`}
            alt={`by ${img.author}`}
            loading="lazy"          // native lazy loading
            width={300}
            height={200}
          />
        );
      })}
      {loading && <p>Loading more...</p>}
    </div>
  );
}
```

## Key points to mention

- **IntersectionObserver** is the modern, performant way to detect "reached the bottom" — far better than listening to `scroll` events (which fire constantly).
- Attach the observer to the **last item** (or a dedicated sentinel div); when it enters the viewport, bump the page.
- **`loading="lazy"`** on `<img>` defers offscreen image downloads natively.
- Set `width`/`height` (or `aspect-ratio`) to prevent layout shift as images load.
- **Disconnect** the previous observer before creating a new one to avoid leaks.

## Common follow-ups

- Add a loading skeleton / spinner while fetching.
- Stop observing when there's no more data (`hasMore` flag).
- Debounce or guard against duplicate page loads.
- Compare with scroll-event + throttle approach.
