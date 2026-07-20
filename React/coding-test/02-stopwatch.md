# 2. Stopwatch (Start, Pause, Stop)

**Problem:** Implement a stopwatch with start, pause, and stop (reset) functionality.

**Concepts tested:** `setInterval` with `useRef`, `useEffect` cleanup, avoiding stale closures, formatting time.

---

## Solution

```jsx
import { useState, useRef } from "react";

export default function Stopwatch() {
  const [ms, setMs] = useState(0);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef(null);

  const start = () => {
    if (running) return;
    setRunning(true);
    const startTime = Date.now() - ms;               // resume from current elapsed
    intervalRef.current = setInterval(() => {
      setMs(Date.now() - startTime);
    }, 10);
  };

  const pause = () => {
    setRunning(false);
    clearInterval(intervalRef.current);
  };

  const stop = () => {
    setRunning(false);
    clearInterval(intervalRef.current);
    setMs(0);
  };

  const format = (t) => {
    const mm = String(Math.floor(t / 60000)).padStart(2, "0");
    const ss = String(Math.floor((t % 60000) / 1000)).padStart(2, "0");
    const cs = String(Math.floor((t % 1000) / 10)).padStart(2, "0");
    return `${mm}:${ss}:${cs}`;
  };

  return (
    <div>
      <h1>{format(ms)}</h1>
      <button onClick={start} disabled={running}>Start</button>
      <button onClick={pause} disabled={!running}>Pause</button>
      <button onClick={stop}>Stop</button>
    </div>
  );
}
```

## Key points to mention

- Store the interval id in a **ref** — it must survive re-renders but shouldn't trigger them.
- Deriving elapsed time from `Date.now() - startTime` is **more accurate** than incrementing a counter, because `setInterval` drifts.
- Always **`clearInterval`** on pause/stop to avoid multiple overlapping intervals and memory leaks.
- Guard `start` so clicking it twice doesn't spawn two intervals.

## Common follow-ups

- Add a **lap** feature (push current time into an array).
- Clean up in a `useEffect` return so the interval stops on unmount.
