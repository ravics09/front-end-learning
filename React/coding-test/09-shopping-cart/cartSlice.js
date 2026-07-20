import { createSlice, createSelector } from "@reduxjs/toolkit";

const initialState = {
  items: [], // [{ id, name, price, qty }]
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    // createSlice uses Immer, so we can "mutate" state safely here — Immer
    // produces a correct immutable update under the hood.
    addItem(state, action) {
      const product = action.payload;
      const existing = state.items.find((i) => i.id === product.id);
      if (existing) {
        existing.qty += 1;
      } else {
        state.items.push({ ...product, qty: 1 });
      }
    },
    increment(state, action) {
      const item = state.items.find((i) => i.id === action.payload);
      if (item) item.qty += 1;
    },
    decrement(state, action) {
      const item = state.items.find((i) => i.id === action.payload);
      if (!item) return;
      item.qty -= 1;
      if (item.qty <= 0) {
        state.items = state.items.filter((i) => i.id !== item.id);
      }
    },
    removeItem(state, action) {
      state.items = state.items.filter((i) => i.id !== action.payload);
    },
    clearCart(state) {
      state.items = [];
    },
  },
});

export const { addItem, increment, decrement, removeItem, clearCart } =
  cartSlice.actions;

// Memoised selectors — components subscribe only to what they need.
export const selectCartItems = (state) => state.cart.items;

export const selectCartTotal = createSelector([selectCartItems], (items) =>
  items.reduce((sum, i) => sum + i.price * i.qty, 0)
);

export const selectCartCount = createSelector([selectCartItems], (items) =>
  items.reduce((sum, i) => sum + i.qty, 0)
);

export default cartSlice.reducer;
