# 02. Stopwatch (Start, Pause, Stop)

**Problem:** Stopwatch with start, pause, and stop (reset).

**Approach:** Local state + refs for the interval. Elapsed time is derived from timestamps for accuracy.

## Files
- [`Stopwatch.jsx`](./Stopwatch.jsx)

## Key points to mention
- Store the interval id and start timestamp in **refs** (must survive renders, must not trigger them).
- Compute elapsed as `Date.now() - startRef` — **more accurate** than incrementing a counter, which drifts.
- Always **`clearInterval`** on pause/stop; a `useEffect` cleanup clears it on unmount too.
- Guard `start` so double-clicking doesn't spawn two intervals; disable buttons per state.

## Follow-ups
- Lap times (push into an array); keyboard shortcuts.
