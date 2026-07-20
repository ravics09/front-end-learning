# 24. Image Carousel / Slider

**Problem:** Carousel with next/prev, dot indicators, wrap-around, and autoplay.

**Approach:** Index state with modulo wrap; autoplay via interval with cleanup.

## Files
- [`Carousel.jsx`](./Carousel.jsx)

## Key points to mention
- **Modulo arithmetic** for wrap-around: `(i + 1) % len` and `(i - 1 + len) % len`.
- Autoplay `setInterval` is **cleaned up** on unmount and reset when the index/config changes (so manual navigation restarts the timer).
- Dot indicators jump directly; highlight the active dot (`aria-current`).
- Extras: pause on hover, keyboard arrows, touch swipe.
