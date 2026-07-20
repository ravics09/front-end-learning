# Shared Setup

Reusable building blocks the coding-test solutions depend on. Import these instead of copy-pasting boilerplate into every challenge — that's exactly what an interviewer wants to see.

## Files

| File | Purpose |
|------|---------|
| [`AppProviders.jsx`](./AppProviders.jsx) | Wraps the app once with `QueryClientProvider` + Redux `Provider`. |
| [`queryClient.js`](./queryClient.js) | A single configured TanStack Query `QueryClient` with sensible defaults. |
| [`store.js`](./store.js) | The Redux Toolkit store, combining per-feature slices. |
| [`useDebounce.js`](./useDebounce.js) | A tiny debounce hook used by search / autocomplete challenges. |

## Dependencies

These solutions assume a Vite + React project with:

```bash
npm install @tanstack/react-query @tanstack/react-query-devtools
npm install @reduxjs/toolkit react-redux
```

## Wire up the providers once

```jsx
// src/main.jsx
import { createRoot } from "react-dom/client";
import { AppProviders } from "./coding-test/shared/AppProviders";
import App from "./App";

createRoot(document.getElementById("root")).render(
  <AppProviders>
    <App />
  </AppProviders>
);
```

After this, any challenge can use `useQuery` / `useInfiniteQuery` (data fetching) or `useSelector` / `useDispatch` (Redux) without extra setup.

## Why these choices

- **TanStack Query** for anything that talks to a server. It gives caching, deduping, background refetch, request cancellation (via the `signal`), loading/error/`isFetching` states, retries, and pagination/infinite-scroll helpers out of the box — so we stop hand-rolling `useEffect` + `useState` fetch logic.
- **Redux Toolkit** for genuinely global client state that many unrelated components read and write (the shopping cart, the toast queue). `createSlice` gives us "mutating" reducer syntax (backed by Immer) with far less boilerplate than classic Redux.
- **`useDebounce`** to avoid firing a query on every keystroke. Combined with TanStack Query's automatic cancellation of superseded requests, this removes race conditions in search.

> Rule of thumb: **server state → TanStack Query**, **shared client state → Redux Toolkit**, **local UI state → `useState`/`useReducer`**. Don't put server data in Redux, and don't reach for Redux when local state is enough.
