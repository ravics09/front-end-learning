# 13. Accordion / FAQ

**Problem:** Build an accordion where clicking a header expands its panel. Support single-open (only one at a time) or multi-open.

**Concepts tested:** active/open state, conditional rendering, accessibility.

---

## Solution (single-open)

```jsx
import { useState } from "react";

const ITEMS = [
  { id: 1, q: "What is React?", a: "A library for building UIs." },
  { id: 2, q: "What are hooks?", a: "Functions to use state/lifecycle in components." },
];

export default function Accordion() {
  const [openId, setOpenId] = useState(null);

  const toggle = (id) => setOpenId((cur) => (cur === id ? null : id));

  return (
    <div>
      {ITEMS.map(({ id, q, a }) => {
        const isOpen = openId === id;
        return (
          <div key={id}>
            <button aria-expanded={isOpen} onClick={() => toggle(id)}>
              {q}
            </button>
            {isOpen && <div role="region">{a}</div>}
          </div>
        );
      })}
    </div>
  );
}
```

## Multi-open variant

```jsx
const [openIds, setOpenIds] = useState(new Set());
const toggle = (id) =>
  setOpenIds((prev) => {
    const next = new Set(prev);
    next.has(id) ? next.delete(id) : next.add(id);
    return next;
  });
```

## Key points to mention

- Single-open stores **one id**; clicking the open item again closes it (toggle to `null`).
- Multi-open stores a **Set** of open ids (copy it before mutating for immutability).
- Use `aria-expanded` on the trigger button for accessibility.
