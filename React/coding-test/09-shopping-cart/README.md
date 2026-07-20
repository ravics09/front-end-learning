# 09. Shopping Cart (Redux Toolkit)

**Problem:** Add items, change quantities, remove items, and show the total.

**Optimized approach:** **Redux Toolkit** `createSlice`. The cart is genuinely **global client state** — many unrelated components (product list, header badge, cart page, checkout) read and write it — which is exactly what a shared store is for.

## Files
- [`cartSlice.js`](./cartSlice.js) — slice: reducers + memoised selectors.
- [`ShoppingCart.jsx`](./ShoppingCart.jsx) — UI via `useSelector` / `useDispatch`.
- Registered in [`../shared/store.js`](../shared/store.js).

## Why Redux Toolkit here (not `useState`/context)
- The cart is shared across the app; lifting it to a single store avoids prop-drilling and keeps one source of truth.
- **`createSlice` + Immer** lets us write "mutating" reducer code (`item.qty += 1`) that's actually immutable — far less boilerplate than classic Redux.
- **Memoised selectors** (`createSelector`) mean the total/count recompute only when items change, and components re-render only for the slice they subscribe to.

## Key points to mention
- Adding an existing product **increments quantity** instead of duplicating.
- Decrementing to 0 **removes** the item (edge case).
- **Total is a derived selector**, never stored in state.
- The header could show a badge via `selectCartCount` without touching this component.

## Follow-ups
- Persist with `redux-persist`; add discount/tax; async checkout with `createAsyncThunk`.
