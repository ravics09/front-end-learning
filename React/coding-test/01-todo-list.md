# 1. To-Do List (Add & Remove Tasks)

**Problem:** Build a to-do list where a user can add a task and remove tasks from the list.

**Concepts tested:** array state, immutable updates, controlled input, list rendering with stable keys, empty state.

---

## Solution

```jsx
import { useState } from "react";

export default function TodoList() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("");

  const addTask = (e) => {
    e.preventDefault();
    const value = text.trim();
    if (!value) return;                       // ignore empty input
    setTasks((prev) => [...prev, { id: Date.now(), text: value }]);
    setText("");                              // reset field
  };

  const removeTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  return (
    <div>
      <form onSubmit={addTask}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a task..."
          aria-label="New task"
        />
        <button type="submit">Add</button>
      </form>

      {tasks.length === 0 ? (
        <p>No tasks yet. Add one above.</p>
      ) : (
        <ul>
          {tasks.map((task) => (
            <li key={task.id}>
              {task.text}
              <button onClick={() => removeTask(task.id)} aria-label="Remove">
                ✕
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
```

## Key points to mention

- Use a **unique id** (`Date.now()` or `crypto.randomUUID()`) as the key, not the array index — the list mutates.
- **Immutable updates**: `[...prev, item]` to add, `filter` to remove.
- Trim and guard against **empty submissions**.
- Wrapping the input in a `<form>` with `onSubmit` gives you Enter-to-submit for free.

## Common follow-ups

- Mark tasks complete (toggle a `done` flag with `map`).
- Edit a task inline.
- Persist to `localStorage` via `useEffect`.
- Filter by all/active/completed.
