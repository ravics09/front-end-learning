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
