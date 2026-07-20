import { useState } from "react";

const ITEMS = [
  { id: 1, q: "What is React?", a: "A library for building UIs from components." },
  { id: 2, q: "What are hooks?", a: "Functions to use state/lifecycle in components." },
  { id: 3, q: "What is JSX?", a: "HTML-like syntax compiled to createElement calls." },
];

/** allowMultiple=false -> single-open; true -> multiple panels can be open. */
export default function Accordion({ allowMultiple = false }) {
  const [openIds, setOpenIds] = useState(() => new Set());

  const toggle = (id) => {
    setOpenIds((prev) => {
      const next = new Set(allowMultiple ? prev : []); // reset when single-open
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  return (
    <div>
      {ITEMS.map(({ id, q, a }) => {
        const isOpen = openIds.has(id);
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
