import { useState } from "react";

const LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // cols
  [0, 4, 8], [2, 4, 6],            // diagonals
];

function getWinner(board) {
  for (const [a, b, c] of LINES) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) return board[a];
  }
  return null;
}

export default function TicTacToe() {
  const [board, setBoard] = useState(() => Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);

  const winner = getWinner(board);
  const isDraw = !winner && board.every(Boolean);

  const handleClick = (i) => {
    if (board[i] || winner) return; // ignore filled cell / finished game
    const next = [...board];
    next[i] = xIsNext ? "X" : "O";
    setBoard(next);
    setXIsNext((p) => !p);
  };

  const reset = () => {
    setBoard(Array(9).fill(null));
    setXIsNext(true);
  };

  const status = winner
    ? `Winner: ${winner}`
    : isDraw
    ? "Draw!"
    : `Next: ${xIsNext ? "X" : "O"}`;

  return (
    <div>
      <p>{status}</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 40px)" }}>
        {board.map((cell, i) => (
          <button key={i} onClick={() => handleClick(i)} style={{ height: 40 }}>
            {cell}
          </button>
        ))}
      </div>
      <button onClick={reset}>Restart</button>
    </div>
  );
}
