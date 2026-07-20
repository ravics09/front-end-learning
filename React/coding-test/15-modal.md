# 15. Modal (with Portal)

**Problem:** Build a reusable modal that renders above everything, closes on overlay click and the Escape key.

**Concepts tested:** React portals, `useEffect` for key listeners, cleanup, event propagation.

---

## Solution

```jsx
import { useEffect } from "react";
import { createPortal } from "react-dom";

export default function Modal({ isOpen, onClose, children }) {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";        // prevent background scroll
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return createPortal(
    <div className="overlay" onClick={onClose} role="presentation">
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}   // don't close when clicking inside
      >
        <button onClick={onClose} aria-label="Close">✕</button>
        {children}
      </div>
    </div>,
    document.body
  );
}
```

### Usage

```jsx
const [open, setOpen] = useState(false);
<button onClick={() => setOpen(true)}>Open</button>
<Modal isOpen={open} onClose={() => setOpen(false)}>
  <h2>Hello</h2>
</Modal>
```

## Key points to mention

- **Portal** renders the modal into `document.body`, escaping parent `overflow`/`z-index` traps while staying in the React tree (events still bubble).
- **`stopPropagation`** on the inner box so clicking content doesn't trigger the overlay's `onClose`.
- Close on **Escape**, lock **body scroll**, and clean everything up in the effect return.
- Accessibility: `role="dialog"`, `aria-modal`, and ideally **focus trapping** + returning focus to the trigger on close.
