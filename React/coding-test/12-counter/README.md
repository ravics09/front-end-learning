# 12. Counter

**Problem:** Increment, decrement, reset. Optional step + min/max bounds.

**Approach:** Local `useState` with the functional updater.

## Files
- [`Counter.jsx`](./Counter.jsx)

## Key points to mention
- Use **`setCount(c => c + step)`** so rapid clicks / async updates never read stale state.
- **Clamp** to min/max and disable buttons at the boundaries.

> Note: a counter is the canonical Redux Toolkit `createSlice` example, but for a single local counter `useState` is the correct, simplest choice. Reach for Redux only when the value is shared across the app.
