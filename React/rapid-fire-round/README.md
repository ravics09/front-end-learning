# React Rapid Fire Round

Quick-hit React facts for last-minute revision. One line each — if you can't answer in a sentence, revisit the [interview-preparation](../interview-preparation) files. Questions are grouped by topic and roughly ordered basic → advanced.

---

## Index

- [Core Concepts](#core-concepts)
- [Components & Props](#components--props)
- [State](#state)
- [Hooks](#hooks)
- [useEffect & Side Effects](#useeffect--side-effects)
- [Performance & Memoization](#performance--memoization)
- [Rendering & Reconciliation](#rendering--reconciliation)
- [Context & State Management](#context--state-management)
- [Patterns](#patterns)
- [Forms](#forms)
- [Routing & Data](#routing--data)
- [Advanced / Modern React](#advanced--modern-react)
- [Rapid "Difference Between" Hits](#rapid-difference-between-hits)

---

## Core Concepts
- **React** = a JS library for building UIs with reusable components.
- **Declarative** = describe the UI for a state; React updates the DOM.
- **JSX** = HTML-like syntax compiled to `React.createElement` calls.
- **Library vs framework** → React is a library (view layer only).
- **Virtual DOM** = in-memory tree React diffs to update the real DOM minimally.
- **One-way data flow** = data goes parent → child via props.
- Use `className` not `class`, `htmlFor` not `for` in JSX.

## Components & Props
- **Component** = function returning JSX.
- **Props** = read-only inputs from parent; never mutate them.
- **`children`** = special prop for nested content.
- **Fragment** (`<>...</>`) = group elements with no extra DOM node.
- Function components + hooks are the modern default over class components.
- Component names must be **PascalCase**.

## State
- **State** = internal, mutable data that triggers re-render on change.
- Update state only via the setter — never mutate directly.
- State updates are **asynchronous** and **batched**.
- Use the **functional updater** `setX(prev => ...)` when new state depends on old.
- Keep state **immutable**: spread into new arrays/objects.
- **Derived data** should be computed during render, not stored in state.
- Lift state up to the closest common parent when siblings share it.

## Hooks
- **Rules**: only call at the top level; only from React functions.
- **`useState`** → local state.
- **`useEffect`** → side effects after render.
- **`useRef`** → mutable value/DOM ref that doesn't trigger re-render.
- **`useContext`** → read a context value.
- **`useReducer`** → complex/related state via reducer + dispatch.
- **`useMemo`** → cache a computed value.
- **`useCallback`** → cache a function reference.
- **`useLayoutEffect`** → runs synchronously before paint.
- **`useImperativeHandle`** → customize the ref exposed to a parent.
- **`useTransition` / `useDeferredValue`** → mark work as low-priority.
- **`useSyncExternalStore`** → subscribe to external stores (tear-free).
- **Custom hook** = a `use`-prefixed function reusing hook logic.

## useEffect & Side Effects
- **No deps** → runs every render; **`[]`** → once on mount; **`[a]`** → when `a` changes.
- Return a **cleanup function** for timers, listeners, subscriptions.
- Include every used value in the deps array (avoid **stale closures**).
- Don't use effects for derived data — compute during render.
- Cancel fetches with **`AbortController`** in cleanup.
- Strict Mode double-invokes effects in dev to expose missing cleanup.

## Performance & Memoization
- **`React.memo`** → skip re-render if props are shallow-equal.
- **`useMemo`/`useCallback`** keep values/functions referentially stable.
- Don't over-memoize — measure with the **Profiler** first.
- **Virtualize** long lists (react-window) to render only visible rows.
- **Code split** by route with `React.lazy` + `Suspense`.
- Move state **down**, or pass **children** to avoid re-rendering static subtrees.

## Rendering & Reconciliation
- A component re-renders when its **state**, **props**, **context**, or **parent** changes.
- Re-render ≠ DOM update; React diffs the virtual DOM first.
- **Reconciliation** = diffing old vs new tree.
- **Fiber** = interruptible reconciliation engine (enables concurrency).
- Diffing is **O(n)** via heuristics: type change → rebuild; keys → match children.
- **Keys** must be stable & unique; avoid array index for reorderable lists.

## Context & State Management
- **Context** avoids prop drilling; best for low-frequency global values (theme, auth).
- All consumers re-render when the context **value** changes.
- **Redux Toolkit** = predictable global store with DevTools/middleware.
- **Zustand/Jotai** = lightweight modern alternatives.
- **Server state** (API data) → prefer **React Query / SWR** over manual effects.

## Patterns
- **HOC** = function that takes a component, returns an enhanced one.
- **Render props** = pass a function as a prop to share logic.
- **Custom hooks** have largely replaced HOCs and render props.
- **Compound components** = related components sharing implicit state (e.g., Tabs).
- **Controlled** = React owns input value; **uncontrolled** = DOM owns it (via ref).
- **Portals** = render outside parent DOM hierarchy (modals, tooltips).
- **Error boundaries** = catch render errors (class-only, `componentDidCatch`).

## Forms
- Controlled inputs: `value` + `onChange`.
- `e.preventDefault()` to stop form reload on submit.
- Store multiple fields in one object with computed keys `[name]: value`.
- Validate into an **errors object**; show text errors with ARIA.
- Large forms → **React Hook Form** + **Zod/Yup**.

## Routing & Data
- **React Router** for client-side routing (`<Routes>`, `<Route>`, `useNavigate`, `useParams`).
- Route-based **code splitting** improves initial load.
- **fetch vs axios**: axios auto-parses JSON and rejects on HTTP errors.
- Track **loading / error / empty** states for every fetch.

## Advanced / Modern React
- **Concurrent rendering** (React 18) = interruptible, prioritized rendering.
- **Automatic batching** = multiple updates → one render, even in async code.
- **Suspense** = show fallback while waiting for lazy code/data.
- **Server Components** = run on server, ship zero JS to client.
- **Hydration** = attach interactivity to server-rendered HTML; watch for mismatches.
- **`use client`** marks a client component in the Next.js App Router.
- **React 19**: Actions, `useActionState`, `useOptimistic`, `use` API, `ref` as a prop, React Compiler (auto-memoization).
- **CSR / SSR / SSG / ISR** = client / per-request / build-time / regenerated rendering.

## Rapid "Difference Between" Hits
- **State vs props** → internal & mutable vs external & read-only.
- **`useState` vs `useRef`** → re-renders vs doesn't.
- **`useMemo` vs `useCallback`** → memoize value vs function.
- **`useEffect` vs `useLayoutEffect`** → after paint (async) vs before paint (sync).
- **Controlled vs uncontrolled** → state-driven vs ref-driven inputs.
- **Context vs Redux** → simple shared value vs complex managed store.
- **HOC vs custom hook** → wrapper component vs shared logic, no wrapper.
- **`React.memo` vs `useMemo`** → memoize a component vs a value.
- **Element vs component** → the object returned by JSX vs the function/class.
- **Debounce vs throttle** → run after activity stops vs at most once per interval.
- **CSR vs SSR** → render in browser vs render on server.
- **key by id vs index** → stable/correct vs buggy on reorder.
