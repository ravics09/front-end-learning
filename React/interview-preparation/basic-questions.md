# React Interview Preparation — Basic Questions

Fundamental React questions with answers written in a natural, conversational tone so you can explain them comfortably in an interview. Code examples use modern function components and hooks.

> Tip: In interviews, always tie your answer back to *why* React does something, not just *what* it does.

---

## Index

1. [What is React and why use it?](#1-what-is-react-and-why-use-it)
2. [What is JSX?](#2-what-is-jsx)
3. [What is the difference between a library and a framework — and which is React?](#3-what-is-the-difference-between-a-library-and-a-framework--and-which-is-react)
4. [What are components? Function vs class components?](#4-what-are-components-function-vs-class-components)
5. [What are props?](#5-what-are-props)
6. [What is state and how is it different from props?](#6-what-is-state-and-how-is-it-different-from-props)
7. [What is the `useState` hook?](#7-what-is-the-usestate-hook)
8. [How do you handle events in React?](#8-how-do-you-handle-events-in-react)
9. [What is conditional rendering?](#9-what-is-conditional-rendering)
10. [How do you render lists and why are keys important?](#10-how-do-you-render-lists-and-why-are-keys-important)
11. [What is the Virtual DOM?](#11-what-is-the-virtual-dom)
12. [What are controlled vs uncontrolled components?](#12-what-are-controlled-vs-uncontrolled-components)
13. [What are fragments?](#13-what-are-fragments)
14. [What is the difference between `state` and a normal variable?](#14-what-is-the-difference-between-state-and-a-normal-variable)
15. [What is prop drilling?](#15-what-is-prop-drilling)
16. [What are default props and prop types?](#16-what-are-default-props-and-prop-types)
17. [What is the difference between `export default` and named exports?](#17-what-is-the-difference-between-export-default-and-named-exports)
18. [Why can't you update state directly?](#18-why-cant-you-update-state-directly)

---

### 1. What is React and why use it?

React is a JavaScript library for building user interfaces, maintained by Meta. The core idea is that you build your UI out of small, reusable **components**, and you describe *what* the UI should look like for a given state — React figures out *how* to update the DOM efficiently.

The way I'd pitch it in an interview: React is **declarative** (you describe the end result, not the step-by-step DOM manipulation), **component-based** (reusable pieces), and it uses a **Virtual DOM** so updates are fast. That combination makes complex, interactive UIs much easier to reason about than manually touching the DOM with vanilla JS or jQuery.

---

### 2. What is JSX?

JSX is a syntax extension that lets you write HTML-like markup inside JavaScript. It's not valid JS on its own — a compiler like Babel transforms it into `React.createElement()` calls (or the modern JSX runtime).

```jsx
const element = <h1 className="title">Hello, {name}</h1>;
// compiles roughly to:
// React.createElement("h1", { className: "title" }, "Hello, ", name);
```

Things I'd mention: you use `className` instead of `class` and `htmlFor` instead of `for` (because `class`/`for` are reserved words in JS), you embed JS expressions with curly braces `{}`, and a component must return a single root element (or a Fragment).

---

### 3. What is the difference between a library and a framework — and which is React?

A **library** is a collection of tools you call when you need them — *you* stay in control of the flow. A **framework** calls your code and dictates the structure — it controls the flow (this is "inversion of control").

React is technically a **library** — it only handles the view layer. For routing, data fetching, or global state you bring in other tools (React Router, TanStack Query, Redux). Something like Angular is a full framework because it ships all of that out of the box. Next.js sits on top of React and turns it into more of a framework experience.

---

### 4. What are components? Function vs class components?

Components are the building blocks of a React app — independent, reusable pieces of UI. A component is basically a function that returns JSX.

```jsx
// Function component (modern, preferred)
function Welcome({ name }) {
  return <h1>Hello, {name}</h1>;
}

// Class component (legacy)
class Welcome extends React.Component {
  render() {
    return <h1>Hello, {this.props.name}</h1>;
  }
}
```

Today we almost always write **function components with hooks**. Before hooks (React 16.8), you needed class components for state and lifecycle methods. I'd note that function components are simpler, have less boilerplate, no confusing `this` binding, and make logic reuse easier via custom hooks.

---

### 5. What are props?

Props (short for "properties") are how a parent passes data down to a child component. They're **read-only** — a component must never modify its own props. This one-way data flow (parent → child) is a core React principle and makes apps predictable.

```jsx
function App() {
  return <UserCard name="Ravi" role="Engineer" />;
}

function UserCard({ name, role }) {
  return <p>{name} — {role}</p>;
}
```

You can pass anything as a prop: strings, numbers, objects, arrays, functions (for child-to-parent communication), and even other components via `children`.

---

### 6. What is state and how is it different from props?

State is data that a component **owns and manages internally**, and that can change over time. When state changes, React re-renders the component.

The key distinction I always draw:
- **Props** come from the parent and are read-only (immutable from the child's perspective).
- **State** is local, private, and mutable (via a setter).

A quick analogy: props are like arguments passed into a function; state is like a variable declared inside it that persists across renders.

---

### 7. What is the `useState` hook?

`useState` lets a function component hold state. It returns an array with the current value and a setter function.

```jsx
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0); // 0 is the initial value

  return (
    <button onClick={() => setCount(count + 1)}>
      Clicked {count} times
    </button>
  );
}
```

Important points: calling the setter triggers a re-render, state updates can be **batched** and are **asynchronous**, and when the new state depends on the old value you should use the **functional update** form: `setCount(prev => prev + 1)` to avoid stale-state bugs.

---

### 8. How do you handle events in React?

You attach event handlers with camelCase props like `onClick`, `onChange`, `onSubmit`, and pass a function (not a string).

```jsx
function Form() {
  const handleSubmit = (e) => {
    e.preventDefault(); // stop the page reload
    console.log("submitted");
  };
  return <form onSubmit={handleSubmit}><button>Go</button></form>;
}
```

Worth mentioning: React uses a **synthetic event** system — a cross-browser wrapper around native events that it delegates efficiently. Also, pass the function reference (`onClick={handleClick}`), not the call (`onClick={handleClick()}`), unless you're intentionally using an arrow wrapper to pass arguments.

---

### 9. What is conditional rendering?

It's showing different UI based on some condition — just normal JavaScript inside JSX.

```jsx
function Greeting({ isLoggedIn }) {
  // 1. ternary
  return isLoggedIn ? <Dashboard /> : <Login />;
}

function Notifications({ count }) {
  // 2. logical AND (render only if truthy)
  return <div>{count > 0 && <span>You have {count} messages</span>}</div>;
}
```

A common gotcha to flag: with `&&`, if the left side is the number `0`, React will render `0` on the screen. So prefer `count > 0 && ...` over `count && ...`.

---

### 10. How do you render lists and why are keys important?

You map over an array and return an element for each item. Each element needs a unique `key` prop.

```jsx
function TodoList({ todos }) {
  return (
    <ul>
      {todos.map((todo) => (
        <li key={todo.id}>{todo.text}</li>
      ))}
    </ul>
  );
}
```

Keys help React's **reconciliation** identify which items changed, were added, or removed, so it can update the DOM efficiently and preserve component state. The rule: keys must be **stable and unique** among siblings. Avoid using the array **index as a key** when the list can reorder or items can be inserted/deleted — it causes subtle bugs with state and inputs.

---

### 11. What is the Virtual DOM?

The Virtual DOM is a lightweight JavaScript representation of the real DOM. When state changes, React builds a new virtual tree, **diffs** it against the previous one (a process called reconciliation), and then applies only the minimal set of changes to the real DOM.

Why it matters: direct DOM manipulation is slow, and doing it manually is error-prone. The Virtual DOM lets you write code as if you're re-rendering the whole UI on every change, while React handles making that efficient under the hood.

---

### 12. What are controlled vs uncontrolled components?

This is about who owns a form input's value:

- **Controlled**: React state is the single source of truth. The input's value comes from state and updates via `onChange`.
- **Uncontrolled**: the DOM holds the value, and you read it when needed using a `ref`.

```jsx
// Controlled
function ControlledInput() {
  const [value, setValue] = useState("");
  return <input value={value} onChange={(e) => setValue(e.target.value)} />;
}

// Uncontrolled
function UncontrolledInput() {
  const inputRef = useRef(null);
  return <input ref={inputRef} defaultValue="hi" />;
}
```

Controlled is usually preferred because it gives you full control for validation, conditional disabling, and formatting. Uncontrolled is handy for simple forms or integrating non-React code.

---

### 13. What are fragments?

A Fragment lets you group multiple children without adding an extra wrapper node to the DOM. Useful because a component can only return one root element.

```jsx
function Row() {
  return (
    <>
      <td>Name</td>
      <td>Role</td>
    </>
  );
}
```

`<>...</>` is the short syntax; the long form `<React.Fragment>` is needed when you have to pass a `key` (e.g., in a list of fragments). The benefit is cleaner DOM without pointless wrapper `<div>`s.

---

### 14. What is the difference between `state` and a normal variable?

A normal variable inside a component is recreated on every render and **doesn't trigger a re-render** when changed — and its value is lost between renders. State (via `useState`) **persists across renders** and **triggers a re-render** when updated.

```jsx
function Demo() {
  let a = 0;                 // resets every render, no re-render on change
  const [b, setB] = useState(0); // persists, re-renders on setB
  // clicking would update b on screen, but changing `a` would do nothing visible
}
```

So: if a value affects what's on screen and needs to survive re-renders, it belongs in state (or a ref if it shouldn't trigger renders).

---

### 15. What is prop drilling?

Prop drilling is when you pass data through many intermediate components that don't actually use it, just to get it to a deeply nested child. It makes code verbose and harder to maintain.

```jsx
// App → Layout → Sidebar → UserMenu just to pass `user`
<Layout user={user}>...</Layout>  // Layout doesn't need user, only UserMenu does
```

The common solutions I'd mention: the **Context API** for app-wide data (theme, auth, locale), component composition (passing `children`), or a state management library like Redux/Zustand for larger apps.

---

### 16. What are default props and prop types?

**Default props** provide fallback values when a prop isn't passed. With function components, the cleanest way is default parameter values:

```jsx
function Button({ label = "Click me", variant = "primary" }) {
  return <button className={variant}>{label}</button>;
}
```

**PropTypes** is a runtime type-checking library for props (helpful in JS projects without TypeScript):

```jsx
Button.propTypes = { label: PropTypes.string, variant: PropTypes.string };
```

In interviews I'd add that many teams now use **TypeScript** instead, which catches type errors at compile time rather than runtime.

---

### 17. What is the difference between `export default` and named exports?

- **`export default`** — one per file; imported without braces and can be renamed freely: `import Button from "./Button"`.
- **Named exports** — as many as you want per file; imported with braces and the exact name: `import { useAuth, AuthProvider } from "./auth"`.

Practical convention: a component file often uses a default export for the main component and named exports for helpers/hooks. There's no functional advantage — it's about clarity and consistency in your codebase.

---

### 18. Why can't you update state directly?

If you mutate state directly (like `state.count = 5` or `array.push(x)`), React won't know anything changed, so it **won't re-render**. React relies on you calling the setter to schedule an update, and it compares references to decide what changed.

```jsx
// Wrong — mutates and won't re-render reliably
todos.push(newTodo);
setTodos(todos);

// Right — create a new array (new reference)
setTodos([...todos, newTodo]);
```

This is why **immutability** matters in React: always produce a new object/array rather than mutating the existing one, so React's reference comparison detects the change.

---

*Next: [medium-questions.md](./medium-questions.md) · [advanced-questions.md](./advanced-questions.md)*
