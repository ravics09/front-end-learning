# 23. Nested Comments (Recursive Rendering)

**Problem:** Render a threaded comment tree where each comment can have replies nested to any depth, with the ability to reply.

**Concepts tested:** recursion / self-referencing components, tree data, recursive immutable updates.

---

## Solution

```jsx
import { useState } from "react";

const initialComments = [
  {
    id: 1,
    text: "Great post!",
    replies: [
      { id: 2, text: "Agreed.", replies: [] },
    ],
  },
];

function Comment({ node, onReply }) {
  const [replyText, setReplyText] = useState("");
  const [showBox, setShowBox] = useState(false);

  return (
    <div style={{ marginLeft: 20, borderLeft: "1px solid #ddd", paddingLeft: 10 }}>
      <p>{node.text}</p>
      <button onClick={() => setShowBox((s) => !s)}>Reply</button>
      {showBox && (
        <div>
          <input value={replyText} onChange={(e) => setReplyText(e.target.value)} />
          <button
            onClick={() => {
              if (replyText.trim()) onReply(node.id, replyText.trim());
              setReplyText("");
              setShowBox(false);
            }}
          >
            Post
          </button>
        </div>
      )}
      {node.replies.map((child) => (
        <Comment key={child.id} node={child} onReply={onReply} />
      ))}
    </div>
  );
}

export default function CommentThread() {
  const [comments, setComments] = useState(initialComments);

  // Recursively insert a reply under the matching id, immutably.
  const addReply = (parentId, text) => {
    const insert = (nodes) =>
      nodes.map((n) => {
        if (n.id === parentId) {
          return { ...n, replies: [...n.replies, { id: Date.now(), text, replies: [] }] };
        }
        return { ...n, replies: insert(n.replies) };
      });
    setComments((prev) => insert(prev));
  };

  return (
    <div>
      {comments.map((c) => (
        <Comment key={c.id} node={c} onReply={addReply} />
      ))}
    </div>
  );
}
```

## Key points to mention

- A comment **renders itself** for each reply — the component is **recursive**.
- Updating a nested tree immutably requires a **recursive map** that rebuilds the path to the changed node.
- Each nesting level adds indentation; keys must be unique per level.

## Common follow-ups

- Collapse/expand a subtree; show reply counts.
- Normalize the data (store by id with `parentId`) for very deep trees to avoid deep recursion.
