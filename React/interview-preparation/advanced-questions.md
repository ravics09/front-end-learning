# React Interview Preparation — Advanced Questions

Deep-dive React questions on internals, performance, concurrent features, and architecture. These separate mid-level from senior candidates — the answers emphasize *how React works under the hood* and real-world trade-offs.

---

## Index

1. [How does reconciliation work, and what is the Fiber architecture?](#1-how-does-reconciliation-work-and-what-is-the-fiber-architecture)
2. [What is the diffing algorithm and how do keys affect it?](#2-what-is-the-diffing-algorithm-and-how-do-keys-affect-it)
3. [What is concurrent rendering in React 18?](#3-what-is-concurrent-rendering-in-react-18)
4. [What are `useTransition` and `useDeferredValue`?](#4-what-are-usetransition-and-usedeferredvalue)
5. [What is Suspense and how does it work?](#5-what-is-suspense-and-how-does-it-work)
6. [What is code splitting and lazy loading?](#6-what-is-code-splitting-and-lazy-loading)
7. [How do you optimize performance in a React app?](#7-how-do-you-optimize-performance-in-a-react-app)
8. [What are React Server Components?](#8-what-are-react-server-components)
9. [What is hydration and what problems does it cause?](#9-what-is-hydration-and-what-problems-does-it-cause)
10. [What is `useSyncExternalStore` and why was it added?](#10-what-is-usesyncexternalstore-and-why-was-it-added)
11. [How does automatic batching work in React 18?](#11-how-does-automatic-batching-work-in-react-18)
12. [What is `useImperativeHandle`?](#12-what-is-useimperativehandle)
13. [What is a stale closure and how do you avoid it?](#13-what-is-a-stale-closure-and-how-do-you-avoid-it)
14. [What does Strict Mode do?](#14-what-does-strict-mode-do)
15. [How would you architect a large-scale React application?](#15-how-would-you-architect-a-large-scale-react-application)
16. [What are the key changes in React 19?](#16-what-are-the-key-changes-in-react-19)
17. [How do you prevent unnecessary re-renders in a deeply nested tree?](#17-how-do-you-prevent-unnecessary-re-renders-in-a-deeply-nested-tree)
18. [What is the difference between CSR, SSR, SSG, and ISR?](#18-what-is-the-difference-between-csr-ssr-ssg-and-isr)

---

### 1. How does reconciliation work, and what is the Fiber architecture?

**Reconciliation** is the process React uses to figure out what changed between the previous render and the new one, so it can update the DOM with minimal work. When state changes, React builds a new tree of elements and compares it to the old one.

**Fiber** (introduced in React 16) is the reimplementation of the reconciliation engine. The key idea is that rendering work is broken into small **units of work** that can be **paused, resumed, prioritized, and abandoned**. Before Fiber, rendering was synchronous and recursive — a big update could block the main thread and freeze the UI. Fiber makes rendering **interruptible**, which is what enables concurrent features (like keeping the app responsive during a large update).

The way I'd summarize: Fiber is a linked-list-based data structure representing the component tree, plus a scheduler that lets React do work in chunks and yield back to the browser for high-priority tasks like user input.

---

### 2. What is the diffing algorithm and how do keys affect it?

A general tree-diff is O(n³), which is far too slow. React uses a **heuristic O(n)** algorithm based on two assumptions:

1. **Different element types produce different trees.** If a `<div>` becomes a `<span>`, React tears down the old subtree and builds a new one rather than trying to diff them.
2. **Keys tell React which children are stable across renders.** Within a list, React matches elements by key. Same key → reuse and update. Missing/changed key → destroy and recreate.

That's why keys matter so much: with good stable keys, React reorders/updates only what changed. With **index keys** on a reorderable list, React thinks the item at position 2 is "the same" element even though the data moved, causing wrong state, lost input focus, and subtle rendering bugs.

---

### 3. What is concurrent rendering in React 18?

Concurrent rendering is React's ability to **prepare multiple versions of the UI at the same time** and interrupt/pause rendering work. It's not a feature you turn on directly — it's a foundation that powers APIs like `startTransition`, `useDeferredValue`, and streaming Suspense.

The core benefit: React can mark some updates as **low priority (transitions)** so that urgent updates (typing, clicking) aren't blocked by heavy re-renders. Rendering becomes interruptible — React can start rendering a big update, pause to handle a keystroke, then continue. This keeps the app feeling responsive under load. You opt into it via `createRoot` (React 18's new root API).

---

### 4. What are `useTransition` and `useDeferredValue`?

Both mark work as **non-urgent** so the UI stays responsive:

- **`useTransition`** lets you wrap a state update as a low-priority transition, and gives you an `isPending` flag:
```jsx
const [isPending, startTransition] = useTransition();
startTransition(() => setSearchResults(filter(query)));
```
Urgent updates (like the input value) apply immediately; the expensive filtering happens as an interruptible transition.

- **`useDeferredValue`** defers a *value* rather than an update — it returns a "lagging" copy that updates at low priority:
```jsx
const deferredQuery = useDeferredValue(query);
const results = useMemo(() => filter(deferredQuery), [deferredQuery]);
```

The classic use case for both is a search/filter over a large list where you want typing to stay snappy while the results catch up.

---

### 5. What is Suspense and how does it work?

`Suspense` lets a component "wait" for something (like lazily-loaded code or async data) and show a **fallback** UI in the meantime, declaratively.

```jsx
<Suspense fallback={<Spinner />}>
  <LazyProfile />
</Suspense>
```

Under the hood, a component "suspends" by throwing a promise; React catches it, shows the fallback, and retries when the promise resolves. Originally it was mainly for `React.lazy` code splitting. Now, combined with frameworks and Server Components, it powers **streaming SSR** and data fetching, so parts of the page can stream in as they become ready instead of blocking the whole page.

---

### 6. What is code splitting and lazy loading?

Code splitting breaks your bundle into smaller chunks that load **on demand**, so users don't download the whole app up front. In React you use `React.lazy` + dynamic `import()`, wrapped in `Suspense`:

```jsx
const Dashboard = React.lazy(() => import("./Dashboard"));

<Suspense fallback={<Spinner />}>
  <Dashboard />
</Suspense>
```

The most common split point is the **route level** (load each page's code when navigated to), but you can also lazy-load heavy components like charts or modals. The payoff is a smaller initial bundle and faster first load — a direct win for metrics like Time to Interactive.

---

### 7. How do you optimize performance in a React app?

I'd structure this as a layered checklist:

**Rendering**
- Memoize expensive components with `React.memo`, values with `useMemo`, callbacks with `useCallback` — but only where it measurably helps.
- Keep state as **local** as possible; lift only what must be shared. Move state down to shrink the re-render area.
- Pass children as props / use composition so a re-rendering parent doesn't force static children to re-render.
- Use stable, unique **keys** in lists.

**Loading**
- Code split by route and lazy-load heavy components.
- **Virtualize** long lists (`react-window`/`react-virtualized`) so you only render visible rows.

**Data**
- Use React Query/SWR for caching and deduping; avoid redundant fetches.

**Measure first**
- Profile with the **React DevTools Profiler** before optimizing — don't guess. Premature memoization adds complexity for no gain.

---

### 8. What are React Server Components?

React Server Components (RSC) run **only on the server** and never ship their JavaScript to the client. They can directly access server resources (databases, filesystem) and render to a special format that's streamed to the browser and merged with client components.

Why they matter:
- **Zero bundle cost** — a server component's code and its heavy dependencies (like a markdown parser) aren't sent to the client.
- **Direct data access** — no need for an API layer just to fetch data for rendering.
- They interleave with **Client Components** (marked `"use client"`) which handle interactivity/state.

The mental model: server components for data-heavy, non-interactive UI; client components for anything with state, effects, or event handlers. Next.js App Router is the main place developers use them today.

---

### 9. What is hydration and what problems does it cause?

Hydration is the process where, after the server sends static HTML, React **attaches event listeners and makes the pre-rendered markup interactive** on the client, reusing the existing DOM instead of recreating it.

Common problems to mention:
- **Hydration mismatch** — if the server-rendered HTML differs from what the client renders on the first pass (e.g., using `Date.now()`, `window`, or random values during render), React warns and can discard the server HTML. Fix by ensuring deterministic first render or deferring client-only bits to `useEffect`.
- **Slow Time to Interactive** — the page looks ready but isn't clickable until hydration finishes. Solutions include **streaming SSR**, **selective/partial hydration**, and Server Components that reduce the JS that needs hydrating.

---

### 10. What is `useSyncExternalStore` and why was it added?

`useSyncExternalStore` is a hook for **subscribing to external (non-React) stores** in a way that's safe with concurrent rendering. It was added in React 18 because concurrent features could cause **tearing** — different parts of the UI reading different values from an external store during a single render.

```jsx
const state = useSyncExternalStore(store.subscribe, store.getSnapshot);
```

You provide a `subscribe` function and a `getSnapshot` function, and React guarantees a consistent, tear-free read. It's mostly used by **state library authors** (Redux, Zustand use it internally) rather than in day-to-day app code, but knowing *why* it exists (tearing under concurrent rendering) is a strong senior signal.

---

### 11. How does automatic batching work in React 18?

Batching means React groups multiple state updates into a **single re-render** for performance. Before React 18, batching only happened inside React event handlers. Updates inside promises, `setTimeout`, or native event handlers each triggered a separate render.

React 18's **automatic batching** extends this everywhere — including async callbacks:

```jsx
setTimeout(() => {
  setCount((c) => c + 1);
  setFlag((f) => !f);
  // React 18: ONE re-render. Pre-18: TWO re-renders.
}, 1000);
```

If you ever need to force a synchronous update outside of batching, there's `flushSync` — but that's rare and usually a sign to reconsider the approach.

---

### 12. What is `useImperativeHandle`?

`useImperativeHandle` customizes the value exposed to a parent when it holds a ref to your component (used with `forwardRef`). Instead of exposing the raw DOM node, you expose a **controlled API**.

```jsx
const Input = forwardRef(function Input(props, ref) {
  const inputRef = useRef();
  useImperativeHandle(ref, () => ({
    focus: () => inputRef.current.focus(),
    clear: () => (inputRef.current.value = ""),
  }));
  return <input ref={inputRef} />;
});
// parent: ref.current.focus() / ref.current.clear()
```

It's an escape hatch for imperative interactions (focus, scroll, play/pause a media player). I'd stress it's used sparingly — React favors declarative props, and reaching for imperative handles too often is usually a design smell.

---

### 13. What is a stale closure and how do you avoid it?

A stale closure happens when a function "captures" a variable from an old render and keeps using that outdated value. It shows up a lot with `useEffect`, `setInterval`, and event handlers.

```jsx
useEffect(() => {
  const id = setInterval(() => {
    setCount(count + 1); // BUG: `count` is frozen at its initial value
  }, 1000);
  return () => clearInterval(id);
}, []); // empty deps → closure captures count = 0 forever
```

Fixes:
- Use the **functional updater**: `setCount(c => c + 1)` — doesn't depend on the captured value.
- Or include the value in the **dependency array** (and re-create the effect).
- Or store the latest value in a **ref** and read `ref.current`.

Explaining stale closures well is a strong signal that you understand how hooks and JS closures interact.

---

### 14. What does Strict Mode do?

`<StrictMode>` is a development-only tool that helps you catch problems early. It:
- **Double-invokes** render functions, effects (mount → unmount → remount), and state updaters to surface impure logic and missing effect cleanups.
- Warns about deprecated APIs and unsafe lifecycles.

```jsx
<React.StrictMode><App /></React.StrictMode>
```

Key points: it has **no effect in production** (no double rendering), and the double-mount behavior in dev is intentional — it's pressuring you to write effects that are safe to run twice (idempotent, with proper cleanup). Many developers get confused by "why does my effect run twice" — that's Strict Mode doing its job.

---

### 15. How would you architect a large-scale React application?

I'd talk through several dimensions:

- **Folder structure**: feature-based (group by domain like `features/auth`, `features/cart`) rather than by file type, so related code lives together and scales better.
- **State strategy**: local state by default; **server state** via React Query; **global client state** via Redux Toolkit/Zustand only where needed; Context for truly app-wide static-ish values.
- **Component design**: small, composable, presentational vs container separation where it helps; a shared UI/design-system library.
- **Data layer**: centralize API access; use TypeScript for end-to-end type safety.
- **Performance**: route-based code splitting, list virtualization, memoization where profiled.
- **Quality**: testing pyramid (unit with React Testing Library, integration, a few E2E with Playwright/Cypress), linting, and CI.
- **Routing/meta-framework**: often Next.js for SSR/SSG, routing, and data fetching conventions.

The theme I'd convey: pick tools based on the *type* of state and the app's actual needs, and keep boundaries clear so features stay independent.

---

### 16. What are the key changes in React 19?

Highlights worth knowing:
- **Actions** — built-in support for handling async transitions in forms, with hooks like `useActionState`, `useFormStatus`, and `useOptimistic` for optimistic UI.
- **`use` API** — read promises and context conditionally during render (unwraps a promise with Suspense).
- **`ref` as a prop** — function components can accept `ref` directly, reducing the need for `forwardRef`.
- **Improved metadata** — `<title>`, `<meta>`, and `<link>` can be rendered directly in components and get hoisted to `<head>`.
- **Better hydration error messages** and support for stylesheets/async scripts.
- The React Compiler (separate, opt-in) that auto-memoizes to reduce manual `useMemo`/`useCallback`.

Even if a company isn't on 19 yet, knowing the direction (Actions, the compiler, less manual memoization) shows you're current.

---

### 17. How do you prevent unnecessary re-renders in a deeply nested tree?

Several complementary techniques:
1. **Move state down** to the smallest component that needs it, so a change doesn't re-render the whole tree.
2. **Lift content up as `children`** — a parent that re-renders won't re-render children passed to it as props/elements, because their element identity is unchanged.
3. **`React.memo`** on pure leaf components, combined with **`useCallback`/`useMemo`** to keep passed props referentially stable.
4. **Split contexts** so a value change only re-renders the consumers that care; or use a selector-based store (Zustand/Redux) to subscribe to slices.
5. **Virtualize** long lists.

I'd emphasize measuring with the Profiler first, then applying the cheapest structural fix (like moving state) before reaching for memoization everywhere.

---

### 18. What is the difference between CSR, SSR, SSG, and ISR?

These are rendering strategies, usually discussed with Next.js:

- **CSR (Client-Side Rendering)** — the browser downloads a mostly-empty HTML shell plus JS, then React renders everything on the client. Fast subsequent navigation, but slower first paint and weaker SEO.
- **SSR (Server-Side Rendering)** — HTML is generated on the server **per request**. Good for SEO and dynamic, personalized pages; costs server compute on each request.
- **SSG (Static Site Generation)** — HTML is generated **at build time** and served from a CDN. Fastest and cheapest, but content is fixed until the next build. Great for blogs/docs/marketing.
- **ISR (Incremental Static Regeneration)** — a hybrid: static pages that **regenerate in the background** on a schedule or on demand, so you get SSG speed with fresher content without a full rebuild.

The senior framing: choose per page based on how dynamic the data is and the SEO/performance requirements — you can mix all four in one app.

---

*Previous: [medium-questions.md](./medium-questions.md) · [basic-questions.md](./basic-questions.md)*
