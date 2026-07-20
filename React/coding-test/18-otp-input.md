# 18. OTP Input

**Problem:** Build an OTP (one-time-password) input of N single-character boxes. Typing advances focus; backspace moves back; support paste.

**Concepts tested:** array of refs, focus management, controlled digits, paste handling.

---

## Solution

```jsx
import { useState, useRef } from "react";

export default function OtpInput({ length = 6, onComplete }) {
  const [values, setValues] = useState(Array(length).fill(""));
  const inputs = useRef([]);

  const setDigit = (index, digit) => {
    if (!/^\d?$/.test(digit)) return;                 // digits only
    const next = [...values];
    next[index] = digit;
    setValues(next);
    if (digit && index < length - 1) inputs.current[index + 1].focus();
    if (next.every((d) => d !== "")) onComplete?.(next.join(""));
  };

  const onKeyDown = (index, e) => {
    if (e.key === "Backspace" && !values[index] && index > 0) {
      inputs.current[index - 1].focus();
    }
  };

  const onPaste = (e) => {
    const digits = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, length);
    if (!digits) return;
    const next = Array(length).fill("");
    digits.split("").forEach((d, i) => (next[i] = d));
    setValues(next);
    inputs.current[Math.min(digits.length, length - 1)].focus();
  };

  return (
    <div onPaste={onPaste}>
      {values.map((val, i) => (
        <input
          key={i}
          ref={(el) => (inputs.current[i] = el)}
          value={val}
          maxLength={1}
          inputMode="numeric"
          onChange={(e) => setDigit(i, e.target.value)}
          onKeyDown={(e) => onKeyDown(i, e)}
        />
      ))}
    </div>
  );
}
```

## Key points to mention

- Keep an **array of refs** (`inputs.current[i]`) to move focus programmatically.
- Auto-advance on entry, and on **Backspace** in an empty box move focus back.
- Handle **paste** of the full code across all boxes — a detail interviewers love.
- Fire `onComplete` when all boxes are filled; restrict input to digits.
