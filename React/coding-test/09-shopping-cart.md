# 9. Shopping Cart Component

**Problem:** Implement a shopping cart — add items, change quantities, remove items, and show the total.

**Concepts tested:** `useReducer` for related actions, derived totals, immutable updates, quantity edge cases.

---

## Solution

```jsx
import { useReducer } from "react";

function cartReducer(state, action) {
  switch (action.type) {
    case "ADD": {
      const existing = state.find((i) => i.id === action.item.id);
      if (existing) {
        return state.map((i) =>
          i.id === action.item.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...state, { ...action.item, qty: 1 }];
    }
    case "INCREMENT":
      return state.map((i) =>
        i.id === action.id ? { ...i, qty: i.qty + 1 } : i
      );
    case "DECREMENT":
      return state
        .map((i) => (i.id === action.id ? { ...i, qty: i.qty - 1 } : i))
        .filter((i) => i.qty > 0); // remove when qty hits 0
    case "REMOVE":
      return state.filter((i) => i.id !== action.id);
    case "CLEAR":
      return [];
    default:
      return state;
  }
}

const PRODUCTS = [
  { id: 1, name: "Keyboard", price: 40 },
  { id: 2, name: "Mouse", price: 25 },
];

export default function ShoppingCart() {
  const [cart, dispatch] = useReducer(cartReducer, []);

  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  return (
    <div>
      <h3>Products</h3>
      {PRODUCTS.map((p) => (
        <div key={p.id}>
          {p.name} — ${p.price}
          <button onClick={() => dispatch({ type: "ADD", item: p })}>Add</button>
        </div>
      ))}

      <h3>Cart</h3>
      {cart.length === 0 ? (
        <p>Cart is empty.</p>
      ) : (
        <ul>
          {cart.map((i) => (
            <li key={i.id}>
              {i.name} × {i.qty} = ${i.price * i.qty}
              <button onClick={() => dispatch({ type: "DECREMENT", id: i.id })}>-</button>
              <button onClick={() => dispatch({ type: "INCREMENT", id: i.id })}>+</button>
              <button onClick={() => dispatch({ type: "REMOVE", id: i.id })}>Remove</button>
            </li>
          ))}
        </ul>
      )}
      <strong>Total: ${total.toFixed(2)}</strong>
    </div>
  );
}
```

## Key points to mention

- **`useReducer`** shines here because several actions (add/increment/decrement/remove) all update the same cart state — it centralizes the logic and reads clearly.
- **Total is derived** with `reduce` during render, never stored in state.
- Adding an existing item **increments quantity** instead of duplicating.
- Decrementing to 0 **removes** the item (edge case interviewers check).
- Every case returns a **new array** (immutability).

## Common follow-ups

- Persist cart to `localStorage`.
- Wrap in Context so any component can `dispatch`.
- Add discount codes or tax to the total calculation.
