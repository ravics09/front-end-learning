# 22. Toast Notifications

**Problem:** Build a toast notification system — any component can trigger a toast that appears and auto-dismisses after a few seconds.

**Concepts tested:** Context for global access, queue in state, per-toast auto-dismiss timers, cleanup.

---

## Solution

```jsx
import { createContext, useContext, useState, useCallback } from "react";

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const remove = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback((message, type = "info", duration = 3000) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => remove(id), duration);   // auto-dismiss
  }, [remove]);

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}
      <div className="toast-container">
        {toasts.map((t) => (
          <div key={t.id} className={`toast toast--${t.type}`} role="status">
            {t.message}
            <button onClick={() => remove(t.id)}>✕</button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export const useToast = () => {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
};
```

### Usage

```jsx
function SaveButton() {
  const { addToast } = useToast();
  return <button onClick={() => addToast("Saved!", "success")}>Save</button>;
}
```

## Key points to mention

- **Context** exposes `addToast` globally so any component can fire notifications without prop drilling.
- Toasts live in an **array (queue)**; each gets a unique id and its own auto-dismiss `setTimeout`.
- Allow manual dismiss too.
- Wrap `addToast`/`remove` in `useCallback` so the context value stays stable.
- Use `role="status"` (polite live region) for screen readers.
