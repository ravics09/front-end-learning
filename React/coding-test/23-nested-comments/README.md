# 23. Nested Comments (Recursive Rendering)

**Problem:** Threaded comments nested to any depth, with replies.

**Approach:** A self-referencing `Comment` component; recursive immutable insert.

## Files
- [`CommentThread.jsx`](./CommentThread.jsx)

## Key points to mention
- A comment **renders itself** for each reply — the component is **recursive**.
- Updating a nested tree immutably needs a **recursive map** that rebuilds the path to the changed node.
- Unique keys per level.

## Follow-ups
- Collapse/expand subtrees; for very deep trees, **normalise** the data (store by id with `parentId`) to avoid deep recursion.
