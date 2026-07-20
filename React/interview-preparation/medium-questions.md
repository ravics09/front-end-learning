# React Interview Preparation — Medium Questions

Intermediate React questions covering hooks in depth, component patterns, and data flow. Answers focus on the reasoning and trade-offs interviewers probe for.

---

## Index

1. [What is the `useEffect` hook and how does the dependency array work?](#1-what-is-the-useeffect-hook-and-how-does-the-dependency-array-work)
2. [How do you clean up side effects in `useEffect`?](#2-how-do-you-clean-up-side-effects-in-useeffect)
3. [What are the rules of hooks?](#3-what-are-the-rules-of-hooks)
4. [What is `useRef` used for?](#4-what-is-useref-used-for)
5. [What is the `useContext` hook?](#5-what-is-the-usecontext-hook)
6. [What is `useReducer` and when do you use it over `useState`?](#6-what-is-usereducer-and-when-do-you-use-it-over-usestate)
7. [What are `useMemo` and `useCallback`?](#7-what-are-usememo-and-usecallback)
8. [What is `React.memo`?](#8-what-is-reactmemo)
9. [What are custom hooks?](#9-what-are-custom-hooks)
10. [What is lifting state up?](#10-what-is-lifting-state-up)
11. [What are Higher-Order Components (HOCs)?](#11-what-are-higher-order-components-hocs)
12. [What is the render props pattern?](#12-what-is-the-render-props-pattern)
13. [What are React Portals?](#13-what-are-react-portals)
14. [What are error boundaries?](#14-what-are-error-boundaries)
15. [What is `forwardRef`?](#15-what-is-forwardref)
16. [How does React handle forms and validation?](#16-how-does-react-handle-forms-and-validation)
17. [What is the difference between `useEffect` and `useLayoutEffect`?](#17-what-is-the-difference-between-useeffect-and-uselayouteffect)
18. [How do you fetch data in React?](#18-how-do-you-fetch-data-in-react)
19. [What causes a component to re-render?](#19-what-causes-a-component-to-re-render)
20. [What is the difference between the Context API and Redux?](#20-what-is-the-difference-between-the-context-api-and-redux)

---

### 1. What is the `useEffect` hook and how does the dependency array work?

`useEffect` lets you run **side effects** — things outside the render/return flow, like data fetching, subscriptions, timers, or manually touching the DOM. It runs *after* the render is committed to the screen.

```jsx
useEffect(() => {
  document.title = `Count: ${count}`;
}, [count]); // runs after first render, then whenever count changes
```

The dependency array controls *when* it re-runs:
- **No array** → runs after every render.
- **Empty `[]`** → runs once, after the initial mount.
- **`[a, b]`** → runs on mount and whenever `a` or `b` changes.

The nuance interviewers love: you must include every value from the component scope that the effect uses, otherwise you get **stale closures**. And a modern point — don't reach for `useEffect` to compute derived data; calculate it during render instead.

---

### 2. How do you clean up side effects in `useEffect`?

You return a **cleanup function** from the effect. React runs it before the effect re-runs and when the component unmounts. This prevents memory leaks and duplicate subscriptions.

```jsx
useEffect(() => {
  const id = setInterval(() => tick(), 1000);
  return () => clearInterval(id); // cleanup
}, []);
```

Classic use cases: clearing timers, unsubscribing from event listeners or WebSockets, and cancelling in-flight requests (e.g., with an `AbortController`). I'd mention that in Strict Mode (dev), React intentionally mounts, unmounts, and remounts components to surface missing cleanups.

---

### 3. What are the rules of hooks?

Two rules:
1. **Only call hooks at the top level** — never inside loops, conditions, or nested functions. React relies on hooks being called in the *same order* every render to track their state.
2. **Only call hooks from React functions** — function components or other custom hooks, not regular JS functions.

```jsx
// Wrong — conditional hook
if (isLoggedIn) { const [x] = useState(0); }

// Right — hook at top level, condition inside
const [x, setX] = useState(0);
if (isLoggedIn) { /* use x */ }
```

The "why" is the important part: React keeps hook state in an ordered list per component, so changing the call order between renders would misalign that list.

---

### 4. What is `useRef` used for?

`useRef` gives you a mutable "box" (`.current`) that persists across renders **without triggering a re-render** when it changes. Two main uses:

1. **Accessing DOM elements** directly:
```jsx
const inputRef = useRef(null);
useEffect(() => inputRef.current.focus(), []);
return <input ref={inputRef} />;
```

2. **Storing mutable values** that shouldn't cause re-renders — like a timer id, a previous value, or a flag.

The key contrast with state: updating a ref doesn't re-render, updating state does. So refs are for values that need to survive renders but aren't part of the visual output.

---

### 5. What is the `useContext` hook?

`useContext` lets a component read a value from a Context Provider without prop drilling. You create a context, wrap part of the tree in a Provider, and consume it anywhere below.

```jsx
const ThemeContext = createContext("light");

function App() {
  return (
    <ThemeContext.Provider value="dark">
      <Toolbar />
    </ThemeContext.Provider>
  );
}

function Toolbar() {
  const theme = useContext(ThemeContext); // "dark"
  return <div className={theme}>...</div>;
}
```

Great for global-ish data: theme, current user, locale. The caveat I'd raise: every consumer re-renders when the context **value** changes, so avoid putting frequently-changing state in a single large context, or you'll cause wide re-renders.

---

### 6. What is `useReducer` and when do you use it over `useState`?

`useReducer` manages state via a reducer function `(state, action) => newState`, similar to Redux. You dispatch actions instead of setting values directly.

```jsx
function reducer(state, action) {
  switch (action.type) {
    case "increment": return { count: state.count + 1 };
    case "reset":     return { count: 0 };
    default:          return state;
  }
}

const [state, dispatch] = useReducer(reducer, { count: 0 });
dispatch({ type: "increment" });
```

I reach for `useReducer` when: state logic is **complex** or has multiple sub-values, the **next state depends on the previous** in intricate ways, or several actions update the same state. It centralizes update logic and makes transitions easier to test than several scattered `useState` calls.

---

### 7. What are `useMemo` and `useCallback`?

Both are **memoization** hooks for performance — they cache something between renders as long as dependencies don't change.

- **`useMemo`** caches a computed **value** (skip expensive recalculation):
```jsx
const sorted = useMemo(() => hugeList.sort(compare), [hugeList]);
```
- **`useCallback`** caches a **function reference** (so it stays stable across renders):
```jsx
const handleClick = useCallback(() => doThing(id), [id]);
```

`useCallback(fn, deps)` is basically `useMemo(() => fn, deps)`. When to use them: passing a stable callback/value to a `React.memo` child so it doesn't re-render, or memoizing genuinely expensive computations. The interview-worthy caution: **don't over-memoize** — it adds complexity and memory cost, and premature use can hurt more than help.

---

### 8. What is `React.memo`?

`React.memo` is a higher-order component that **memoizes a component**, skipping its re-render if its props haven't changed (shallow comparison). It's the function-component equivalent of `PureComponent`.

```jsx
const UserCard = React.memo(function UserCard({ name }) {
  return <div>{name}</div>;
});
```

It helps when a component is expensive to render and its parent re-renders often with the same props. The gotcha: it does a **shallow** prop comparison, so passing a new object/array/function each render defeats it — which is exactly where `useMemo`/`useCallback` come in to keep those references stable.

---

### 9. What are custom hooks?

A custom hook is a JavaScript function starting with `use` that calls other hooks, letting you **extract and reuse stateful logic** across components.

```jsx
function useToggle(initial = false) {
  const [on, setOn] = useState(initial);
  const toggle = useCallback(() => setOn((o) => !o), []);
  return [on, toggle];
}

// usage
const [isOpen, toggleOpen] = useToggle();
```

The big benefit over the old HOC/render-props patterns: custom hooks share **logic** without adding wrapper components or nesting ("wrapper hell"). Common real ones: `useFetch`, `useDebounce`, `useLocalStorage`, `useMediaQuery`.

---

### 10. What is lifting state up?

When two sibling components need to share the same state, you move that state up to their closest common parent and pass it down via props. The parent becomes the single source of truth.

```jsx
function Parent() {
  const [query, setQuery] = useState("");
  return (
    <>
      <SearchInput query={query} onChange={setQuery} />
      <Results query={query} />
    </>
  );
}
```

It keeps data flow predictable (one direction), but if you find yourself lifting state very high and drilling it far down, that's the signal to consider Context or a state library.

---

### 11. What are Higher-Order Components (HOCs)?

An HOC is a function that takes a component and returns a new, enhanced component. It's a pattern for reusing component logic.

```jsx
function withLoading(Component) {
  return function Wrapped({ isLoading, ...props }) {
    if (isLoading) return <Spinner />;
    return <Component {...props} />;
  };
}
const UserListWithLoading = withLoading(UserList);
```

Historically used for cross-cutting concerns (auth, logging, data). I'd note in an interview that **custom hooks have largely replaced HOCs** because they avoid wrapper nesting and prop-name collisions, but you'll still see HOCs in older codebases and libraries (e.g., `connect` from Redux).

---

### 12. What is the render props pattern?

Render props is a technique where a component takes a **function as a prop** (often as `children`) and calls it to decide what to render, passing it some internal state.

```jsx
<MouseTracker>
  {({ x, y }) => <p>Mouse at {x}, {y}</p>}
</MouseTracker>
```

Like HOCs, it was a way to share logic before hooks. It's flexible but can lead to deeply nested JSX ("callback pyramid"). Again, custom hooks are usually the cleaner modern alternative, but render props still shine for some component APIs (e.g., headless UI libraries).

---

### 13. What are React Portals?

Portals let you render a child into a **different part of the DOM** outside the parent component's hierarchy, while keeping it in the React tree (so context and events still work).

```jsx
import { createPortal } from "react-dom";

function Modal({ children }) {
  return createPortal(children, document.getElementById("modal-root"));
}
```

The main use case is **modals, tooltips, and dropdowns** — UI that needs to visually escape a parent's `overflow: hidden` or `z-index` stacking context, while still behaving like part of the component tree for event bubbling.

---

### 14. What are error boundaries?

Error boundaries are components that **catch JavaScript errors** in their child tree during rendering, show a fallback UI, and prevent the whole app from crashing. They're currently only possible as **class components** using `componentDidCatch` / `getDerivedStateFromError`.

```jsx
class ErrorBoundary extends React.Component {
  state = { hasError: false };
  static getDerivedStateFromError() { return { hasError: true }; }
  componentDidCatch(error, info) { logError(error, info); }
  render() {
    return this.state.hasError ? <h1>Something went wrong.</h1> : this.props.children;
  }
}
```

Key limitation to mention: they **don't** catch errors in event handlers, async code, or SSR — only errors during rendering, lifecycle methods, and constructors of the components below them. In practice most teams use a library like `react-error-boundary`.

---

### 15. What is `forwardRef`?

By default you can't put a `ref` on a function component. `forwardRef` lets a component **forward a ref it receives down to a DOM node** (or child), so parents can access it.

```jsx
const FancyInput = forwardRef(function FancyInput(props, ref) {
  return <input ref={ref} {...props} />;
});

// parent can now do:
const ref = useRef();
<FancyInput ref={ref} />;
```

Common when building reusable input/button components in a design system where the parent needs to focus or measure the underlying element. (Note: React 19 lets you pass `ref` as a regular prop, reducing the need for `forwardRef`.)

---

### 16. How does React handle forms and validation?

Most React forms are **controlled** — each field's value lives in state and updates via `onChange`, so you can validate on every keystroke or on submit.

```jsx
function SignupForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!/\S+@\S+\.\S+/.test(email)) return setError("Invalid email");
    setError("");
    // submit...
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={email} onChange={(e) => setEmail(e.target.value)} />
      {error && <span>{error}</span>}
      <button>Submit</button>
    </form>
  );
}
```

For bigger forms I'd mention libraries like **React Hook Form** (uncontrolled + refs for performance) or **Formik**, often paired with a schema validator like **Yup** or **Zod**.

---

### 17. What is the difference between `useEffect` and `useLayoutEffect`?

Both run side effects, but the **timing** differs:
- **`useEffect`** runs **asynchronously after paint** — the browser shows the updated screen first, then the effect runs. This is the default and best for most cases (fetching, subscriptions).
- **`useLayoutEffect`** runs **synchronously after DOM mutations but before paint**. Use it when you need to read layout (measure DOM) and mutate it before the user sees anything, to avoid a visible flicker.

Rule of thumb: reach for `useEffect` by default; only use `useLayoutEffect` when you have a measurable flicker from reading/writing layout, because it blocks painting.

---

### 18. How do you fetch data in React?

The classic approach is `useEffect` + `fetch`/axios, tracking loading and error states:

```jsx
function Users() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/users", { signal: controller.signal })
      .then((r) => r.json())
      .then(setData)
      .catch((e) => { if (e.name !== "AbortError") setError(e); })
      .finally(() => setLoading(false));
    return () => controller.abort();
  }, []);

  if (loading) return <Spinner />;
  if (error) return <p>Failed to load</p>;
  return <List items={data} />;
}
```

The strong answer adds: in real apps, use a data-fetching library like **TanStack Query (React Query)** or **SWR**, which handle caching, deduping, retries, background refetch, and loading/error states for you — far better than hand-rolling `useEffect`.

---

### 19. What causes a component to re-render?

Three main triggers:
1. Its **state** changes (`setState`/setter called).
2. Its **props** change (parent passed new props).
3. Its **parent re-renders** (by default, children re-render too, even if their props didn't change).
4. A **context value** it consumes changes.

The important nuance: a re-render doesn't automatically mean a DOM update — React still diffs the virtual DOM and only touches what actually changed. To prevent *unnecessary* re-renders you use `React.memo`, `useMemo`, `useCallback`, or restructure components (e.g., move state down, or pass elements as `children`).

---

### 20. What is the difference between the Context API and Redux?

Both solve state sharing, but at different scales:

- **Context API** is built into React and is great for **low-frequency, global-ish values** like theme, auth, or locale. It's not a state management tool per se — it's a way to *pass* values without drilling. It has no built-in tooling for complex updates and can cause broad re-renders if misused.
- **Redux** (usually **Redux Toolkit** now) is a dedicated state container for **complex, frequently-changing global state**, with a predictable update pattern (actions/reducers), powerful DevTools (time-travel debugging), middleware, and selective subscriptions that avoid over-rendering.

My take for an interview: use Context for simple shared values; reach for Redux Toolkit (or Zustand/Jotai) when state is large, updated often, or needs debugging/middleware. Don't add Redux "just in case."

---

*Previous: [basic-questions.md](./basic-questions.md) · Next: [advanced-questions.md](./advanced-questions.md)*
