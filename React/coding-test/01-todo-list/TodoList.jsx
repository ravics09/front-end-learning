import { useReducer, useState } from "react";

// A reducer keeps the (add/toggle/remove) transitions in one place and makes
// the update logic easy to test — cleaner than several setState calls.
function todosReducer(state, action) {
  switch (action.type) {
    case "add":
      return [...state, { id: crypto.randomUUID(), text: action.text, done: false }];
    case "toggle":
      return state.map((t) => (t.id === action.id ? { ...t, done: !t.done } : t));
    case "remove":
      return state.filter((t) => t.id !== action.id);
    default:
      return state;
  }
}

export default function TodoList() {
  const [todos, dispatch] = useReducer(todosReducer, []);
  const [text, setText] = useState("");

  const addTask = (e) => {
    e.preventDefault();
    const value = text.trim();
    if (!value) return;
    dispatch({ type: "add", text: value });
    setText("");
  };

  return (
    <div>
      <form onSubmit={addTask}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a task…"
          aria-label="New task"
        />
        <button type="submit">Add</button>
      </form>

      {todos.length === 0 ? (
        <p>No tasks yet.</p>
      ) : (
        <ul>
          {todos.map((t) => (
            <li key={t.id}>
              <label style={{ textDecoration: t.done ? "line-through" : "none" }}>
                <input
                  type="checkbox"
                  checked={t.done}
                  onChange={() => dispatch({ type: "toggle", id: t.id })}
                />
                {t.text}
              </label>
              <button onClick={() => dispatch({ type: "remove", id: t.id })} aria-label="Remove">
                ✕
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
