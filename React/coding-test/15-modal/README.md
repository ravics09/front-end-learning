# 15. Modal (Portal)

**Problem:** Reusable modal that renders above everything, closes on overlay click and Escape.

**Approach:** `createPortal` into `document.body` + effect-based key listener and scroll lock.

## Files
- [`Modal.jsx`](./Modal.jsx)

## Usage
```jsx
const [open, setOpen] = useState(false);
<button onClick={() => setOpen(true)}>Open</button>
<Modal isOpen={open} onClose={() => setOpen(false)}><h2>Hello</h2></Modal>
```

## Key points to mention
- **Portal** escapes parent `overflow`/`z-index` traps while staying in the React tree (events still bubble, context still works).
- **`stopPropagation`** on the inner box so content clicks don't hit the overlay's `onClose`.
- Close on **Escape**, lock **body scroll**, clean up both in the effect return.
- Accessibility: `role="dialog"`, `aria-modal`, plus ideally **focus trap** and returning focus to the trigger on close.
