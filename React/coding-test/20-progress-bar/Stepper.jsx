import { useState } from "react";

const STEPS = ["Account", "Shipping", "Payment", "Review"];

export default function Stepper() {
  const [current, setCurrent] = useState(0);
  const pct = (current / (STEPS.length - 1)) * 100;

  return (
    <div>
      <div style={{ background: "#eee", height: 6, borderRadius: 4 }}>
        <div
          style={{
            width: `${pct}%`,
            height: 6,
            background: "dodgerblue",
            borderRadius: 4,
            transition: "width .3s ease",
          }}
        />
      </div>

      <ol style={{ display: "flex", justifyContent: "space-between", listStyle: "none", padding: 0 }}>
        {STEPS.map((label, i) => (
          <li key={label} style={{ fontWeight: i <= current ? 700 : 400 }}>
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
