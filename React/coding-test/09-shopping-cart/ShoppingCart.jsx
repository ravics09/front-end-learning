import { useSelector, useDispatch } from "react-redux";
import {
  addItem,
  increment,
  decrement,
  removeItem,
  clearCart,
  selectCartItems,
  selectCartTotal,
} from "./cartSlice";

const PRODUCTS = [
  { id: 1, name: "Keyboard", price: 40 },
  { id: 2, name: "Mouse", price: 25 },
  { id: 3, name: "Monitor", price: 180 },
];

export default function ShoppingCart() {
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);
  const dispatch = useDispatch();

  return (
    <div>
      <h3>Products</h3>
      {PRODUCTS.map((p) => (
        <div key={p.id}>
          {p.name} — ${p.price}
          <button onClick={() => dispatch(addItem(p))}>Add to cart</button>
        </div>
      ))}

      <h3>Cart</h3>
      {items.length === 0 ? (
        <p>Cart is empty.</p>
      ) : (
        <>
          <ul>
            {items.map((i) => (
              <li key={i.id}>
                {i.name} × {i.qty} = ${(i.price * i.qty).toFixed(2)}
                <button onClick={() => dispatch(decrement(i.id))}>−</button>
                <button onClick={() => dispatch(increment(i.id))}>+</button>
                <button onClick={() => dispatch(removeItem(i.id))}>Remove</button>
              </li>
            ))}
          </ul>
          <strong>Total: ${total.toFixed(2)}</strong>
          <button onClick={() => dispatch(clearCart())}>Clear cart</button>
        </>
      )}
    </div>
  );
}
