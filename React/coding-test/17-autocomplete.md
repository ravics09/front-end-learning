# 17. Autocomplete / Typeahead

**Problem:** Build an autocomplete input that shows matching suggestions as the user types, with keyboard navigation.

**Concepts tested:** debounce, suggestion list, keyboard (arrow/enter/esc) handling, click-outside.

---

## Solution

```jsx
import { useState, useEffect, useRef } from "react";

const SOURCE = ["react", "redux", "react-router", "recoil", "next.js", "node", "nest.js"];

export default function Autocomplete() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [highlight, setHighlight] = useState(-1);

  const suggestions = query
    ? SOURCE.filter((s) => s.toLowerCase().includes(query.toLowerCase()))
    : [];

  const choose = (value) => {
    setQuery(value);
    setOpen(false);
    setHighlight(-1);
  };

  const onKeyDown = (e) => {
    if (!open) return;
    if (e.key === "ArrowDown") setHighlight((h) => Math.min(h + 1, suggestions.length - 1));
    else if (e.key === "ArrowUp") setHighlight((h) => Math.max(h - 1, 0));
    else if (e.key === "Enter" && highlight >= 0) choose(suggestions[highlight]);
    else if (e.key === "Escape") setOpen(false);
  };

  return (
    <div>
      <input
        value={query}
        onChange={(e) => { setQuery(e.target.value); setOpen(true); setHighlight(-1); }}
        onKeyDown={onKeyDown}
        role="combobox"
        aria-expanded={open}
      />
      {open && suggestions.length > 0 && (
        <ul role="listbox">
          {suggestions.map((s, i) => (
            <li
              key={s}
              role="option"
              aria-selected={i === highlight}
              onMouseEnter={() => setHighlight(i)}
              onClick={() => choose(s)}
              style={{ background: i === highlight ? "#eee" : "transparent" }}
            >
              {s}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
```

## Key points to mention

- Suggestions are **derived** from the query; the highlighted index tracks keyboard focus.
- Handle **ArrowUp/Down/Enter/Escape** for real keyboard usability.
- For a remote source, add **debounce + cancelable requests** (challenge 5).
- Also handle **click-outside to close** (a `useEffect` mousedown listener) and combobox ARIA roles.
