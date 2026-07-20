# 19. Tic-Tac-Toe

**Problem:** Build a two-player tic-tac-toe game with win/draw detection.

**Concepts tested:** immutable board updates, derived winner logic, turn tracking.

---

## Solution

```jsx
import { useState } from "react";

const LINES = [
  [0,1,2],[3,4,5],[6,7,8],  // rows
  [0,3,6],[1,4,7],[2,5,8],  // cols
  [0,4,8],[2,4,6],          // diagonals
];

function getWinner(board) {
  for (const [a, b, c] of LINES) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) return board[a];
  }
  return null;
}

export default function TicTacToe() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);

  const winner = getWinner(board);
  const isDraw = !winner && board.every(Boolean);

  const handleClick = (i) => {
    if (board[i] || winner) return;             // ignore filled cell / finished game
    const next = [...board];
    next[i] = xIsNext ? "X" : "O";
    setBoard(next);
    setXIsNext((p) => !p);
  };

  const reset = () => { setBoard(Array(9).fill(null)); setXIsNext(true); };

  const status = winner ? `Winner: ${winner}` : isDraw ? "Draw!" : `Next: ${xIsNext ? "X" : "O"}`;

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
```

## Key points to mention

- The board is a flat **array of 9**; winner and draw are **derived** each render — no separate state.
- **Immutable** move: copy the board, set one cell.
- Guard clicks on already-filled cells and after the game ends.
- Precompute the 8 winning **lines** and check them.

## Common follow-ups

- Move history / time travel (store an array of past boards).
- Highlight the winning line; scale to N×N.
