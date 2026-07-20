# 20. Progress Bar (Multi-Step)

**Problem:** Build a multi-step progress bar / stepper showing current progress, with next/back controls. (Variant: an auto-filling progress bar.)

**Concepts tested:** step state, percentage calculation, boundary handling, transitions.

---

## Solution (stepper)

```jsx
import { useState } from "react";

const STEPS = ["Account", "Shipping", "Payment", "Review"];

export default function Stepper() {
  const [current, setCurrent] = useState(0);
  const pct = (current / (STEPS.length - 1)) * 100;

  return (
    <div>
      <div className="track" style={{ background: "#eee", height: 6, borderRadius: 4 }}>
        <div
          className="fill"
          style={{ width: `${pct}%`, height: 6, background: "dodgerblue", transition: "width .3s" }}
        />
      </div>

      <ol style={{ display: "flex", justifyContent: "space-between" }}>
        {STEPS.map((label, i) => (
          <li key={label} style={{ fontWeight: i <= current ? "bold" : "normal" }}>
            {label}
          </li>
        ))}
      </ol>

      <button onClick={() => setCurrent((c) => Math.max(0, c - 1))} disabled={current === 0}>
        Back
      </button>
      <button
        onClick={() => setCurrent((c) => Math.min(STEPS.length - 1, c + 1))}
        disabled={current === STEPS.length - 1}
      >
        Next
      </button>
    </div>
  );
}
```

## Auto-filling variant

```jsx
const [progress, setProgress] = useState(0);
useEffect(() => {
  const id = setInterval(() => {
    setProgress((p) => (p >= 100 ? (clearInterval(id), 100) : p + 10));
  }, 300);
  return () => clearInterval(id);
}, []);
```

## Key points to mention

- Store the **current step index**; compute the fill **percentage** from it.
- **Clamp** at the first/last step and disable the boundary buttons.
- Animate width with a CSS `transition` for a smooth bar.
- For the auto variant, stop and clean up the interval at 100%.
