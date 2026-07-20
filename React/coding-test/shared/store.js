import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../09-shopping-cart/cartSlice";
import toastReducer from "../22-toast-notifications/toastSlice";

/**
 * The app-wide Redux Toolkit store.
 *
 * Slices are defined per-feature (co-located with the component that owns
 * them) and combined here. `configureStore` wires up the Redux DevTools
 * extension and `redux-thunk` automatically, and it enables an immutability
 * + serializability check middleware in development.
 */
export const store = configureStore({
  reducer: {
    cart: cartReducer,
    toast: toastReducer,
  },
});
