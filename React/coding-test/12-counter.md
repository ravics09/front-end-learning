# 12. Counter

**Problem:** Build a counter with increment, decrement, and reset. Optionally support a step and min/max bounds.

**Concepts tested:** `useState` basics, functional updates, clamping.

---

## Solution

```jsx
import { useState } from "react";

export default function Counter({ step = 1, min = -Infinity, max = Infinity }) {
  const [count, setCount] = useState(0);

  const clamp = (n) => Math.min(max, Math.max(min, n));

  return (
    <div>
      <button onClick={() => setCount((c) => clamp(c - step))} disabled={count <= min}>
        −
      </button>
      <span>{count}</span>
      <button onClick={() => setCount((c) => clamp(c + step))} disabled={count >= max}>
        +
      </button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}
```

## Key points to mention

- Use the **functional update** form `setCount(c => c + step)` so rapid clicks batch correctly and you never read stale state.
- **Clamp** to min/max and disable buttons at the boundaries.
- Simple, but interviewers watch whether you reach for `count + 1` (stale-prone) vs the updater form.

## Common follow-ups

- Async increment inside `setTimeout` — proves why the functional updater matters.
- Persist the count; multiple independent counters.
