# 01. To-Do List (Add, Toggle & Remove)

**Problem:** Add, toggle, and remove tasks.

**Approach:** Local UI state — no server, so no TanStack Query/Redux needed. Uses **`useReducer`** to centralise the add/toggle/remove transitions (cleaner and more testable than scattered `useState` setters).

## Files
- [`TodoList.jsx`](./TodoList.jsx)

## Key points to mention
- **`useReducer`** groups related state transitions in one pure function.
- **Immutable updates**: spread to add, `map` to toggle, `filter` to remove.
- Stable unique keys via `crypto.randomUUID()` — never the array index for a mutable list.
- `<form onSubmit>` gives Enter-to-submit; guard against empty input.

## Follow-ups
- Persist to `localStorage`; filter all/active/completed; inline edit.
