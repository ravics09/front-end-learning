# 16. Star Rating

**Problem:** Build a star rating component (e.g., 5 stars) with hover preview and click to set.

**Concepts tested:** hover vs selected state, controlled value, accessibility.

---

## Solution

```jsx
import { useState } from "react";

export default function StarRating({ total = 5, value = 0, onChange }) {
  const [hover, setHover] = useState(0);

  return (
    <div role="radiogroup" aria-label="Rating">
      {Array.from({ length: total }, (_, i) => {
        const starValue = i + 1;
        const filled = starValue <= (hover || value);
        return (
          <button
            key={starValue}
            role="radio"
            aria-checked={starValue === value}
            aria-label={`${starValue} star`}
            onClick={() => onChange(starValue)}
            onMouseEnter={() => setHover(starValue)}
            onMouseLeave={() => setHover(0)}
            style={{ color: filled ? "gold" : "#ccc" }}
          >
            ★
          </button>
        );
      })}
    </div>
  );
}
```

### Usage

```jsx
const [rating, setRating] = useState(0);
<StarRating value={rating} onChange={setRating} />
```

## Key points to mention

- Two pieces of state matter: the committed **value** (from props) and the transient **hover** value.
- A star is filled when its index `<= (hover || value)` — hover takes visual priority.
- Make it a **controlled** component (`value` + `onChange`) so parents own the data.
- Accessibility: radiogroup semantics or keyboard support elevate the answer.
