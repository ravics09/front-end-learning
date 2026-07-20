# 22. Toast Notifications (Redux Toolkit)

**Problem:** Any component can trigger a toast that appears and auto-dismisses after a few seconds.

**Optimized approach:** **Redux Toolkit** slice for the toast queue. Because toasts are fired from *anywhere* (save handlers, error boundaries, network layer), a global store is a natural fit — any component dispatches `addToast` with zero wiring.

## Files
- [`toastSlice.js`](./toastSlice.js) — queue slice (`addToast` with `prepare` to generate ids, `removeToast`).
- [`ToastContainer.jsx`](./ToastContainer.jsx) — renders the queue + per-toast auto-dismiss timers.
- [`DemoUsage.jsx`](./DemoUsage.jsx) — example of dispatching from anywhere.
- Registered in [`../shared/store.js`](../shared/store.js).

## Key points to mention
- **`prepare` callback** generates a unique `id` (`nanoid`) so the action creator stays clean: `addToast({ message, type })`.
- Each toast gets its own **`setTimeout`** for auto-dismiss, tracked in a ref `Map` so we don't double-schedule; timers are cleared on cleanup to avoid leaks.
- Manual dismiss is also supported.
- `role="status"` (polite live region) announces toasts to screen readers.
- Mount **`ToastContainer` once** near the app root.

## Why Redux (vs Context)
- Context works too, but a store slice scales cleanly (positioning, max-visible, dedupe, programmatic dismiss) and lets non-component code (e.g. an axios interceptor) dispatch toasts via `store.dispatch`.

## Follow-ups
- Limit visible toasts / queue overflow; pause timer on hover; slide-in animation.
