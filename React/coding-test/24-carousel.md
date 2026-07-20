# 24. Image Carousel / Slider

**Problem:** Build an image carousel with next/previous controls, dot indicators, wrap-around, and optional autoplay.

**Concepts tested:** index state with modulo wrap, autoplay interval + cleanup, controls.

---

## Solution

```jsx
import { useState, useEffect } from "react";

export default function Carousel({ images = [], autoPlay = true, interval = 3000 }) {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((i) => (i + 1) % images.length);
  const prev = () => setIndex((i) => (i - 1 + images.length) % images.length);

  useEffect(() => {
    if (!autoPlay || images.length <= 1) return;
    const id = setInterval(next, interval);
    return () => clearInterval(id);          // reset timer / cleanup
  }, [autoPlay, interval, images.length]);

  if (images.length === 0) return <p>No images.</p>;

  return (
    <div style={{ position: "relative", width: 400 }}>
      <img src={images[index]} alt={`Slide ${index + 1}`} width={400} height={250} />

      <button onClick={prev} aria-label="Previous">‹</button>
      <button onClick={next} aria-label="Next">›</button>

      <div style={{ display: "flex", gap: 4, justifyContent: "center" }}>
        {images.map((_, i) => (
          <button
            key={i}
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => setIndex(i)}
            style={{ width: 8, height: 8, borderRadius: "50%", background: i === index ? "#333" : "#ccc" }}
          />
        ))}
      </div>
    </div>
  );
}
```

## Key points to mention

- **Modulo arithmetic** gives clean wrap-around: `(i + 1) % len` forward, `(i - 1 + len) % len` backward.
- Autoplay uses a `setInterval` that's **cleaned up** on unmount / dependency change.
- Dot indicators let users jump directly; highlight the active dot.
- Nice extras: pause autoplay on hover, keyboard arrows, and swipe gestures on touch.
