import { useState } from "react";

const initialComments = [
  { id: 1, text: "Great post!", replies: [{ id: 2, text: "Agreed.", replies: [] }] },
];

function Comment({ node, onReply }) {
  const [replyText, setReplyText] = useState("");
  const [showBox, setShowBox] = useState(false);

  const submit = () => {
    if (replyText.trim()) onReply(node.id, replyText.trim());
    setReplyText("");
    setShowBox(false);
  };

  return (
    <div style={{ marginLeft: 20, borderLeft: "1px solid #ddd", paddingLeft: 10 }}>
      <p>{node.text}</p>
      <button onClick={() => setShowBox((s) => !s)}>Reply</button>
      {showBox && (
        <div>
          <input value={replyText} onChange={(e) => setReplyText(e.target.value)} />
          <button onClick={submit}>Post</button>
        </div>
      )}
      {/* A comment renders itself for each reply -> recursion */}
      {node.replies.map((child) => (
        <Comment key={child.id} node={child} onReply={onReply} />
      ))}
    </div>
  );
}

export default function CommentThread() {
  const [comments, setComments] = useState(initialComments);

  // Recursively rebuild the path to the parent, immutably.
  const addReply = (parentId, text) => {
    const insert = (nodes) =>
      nodes.map((n) =>
        n.id === parentId
          ? { ...n, replies: [...n.replies, { id: Date.now(), text, replies: [] }] }
          : { ...n, replies: insert(n.replies) }
      );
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
