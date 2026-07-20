import { useEffect, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import { selectToasts, removeToast } from "./toastSlice";

/**
 * Renders the toast queue and auto-dismisses each toast after `duration` ms.
 * Mount this once near the app root. Any component can dispatch `addToast`.
 */
export default function ToastContainer({ duration = 3000 }) {
  const toasts = useSelector(selectToasts);
  const dispatch = useDispatch();
  const timers = useRef(new Map());

  useEffect(() => {
    toasts.forEach((t) => {
      if (timers.current.has(t.id)) return; // already scheduled
      const id = setTimeout(() => {
        dispatch(removeToast(t.id));
        timers.current.delete(t.id);
      }, duration);
      timers.current.set(t.id, id);
    });

    // Cleanup on unmount: clear any pending timers.
    const map = timers.current;
    return () => {
      if (toasts.length === 0) {
        map.forEach(clearTimeout);
        map.clear();
      }
    };
  }, [toasts, duration, dispatch]);

  return (
    <div className="toast-container" style={{ position: "fixed", top: 16, right: 16 }}>
      {toasts.map((t) => (
        <div key={t.id} className={`toast toast--${t.type}`} role="status">
          {t.message}
          <button onClick={() => dispatch(removeToast(t.id))} aria-label="Dismiss">
            ✕
          </button>
        </div>
      ))}
    </div>
  );
}
