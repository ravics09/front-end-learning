# 19. Tic-Tac-Toe

**Problem:** Two-player tic-tac-toe with win/draw detection.

**Approach:** Flat board array; winner/draw derived each render.

## Files
- [`TicTacToe.jsx`](./TicTacToe.jsx)

## Key points to mention
- Board is a flat **array of 9**; **winner and draw are derived** (no separate state).
- **Immutable** move: copy the board, set one cell.
- Guard clicks on filled cells and after the game ends.
- Precompute the 8 winning **lines** and check them.

## Follow-ups
- Move history / time travel; highlight the winning line; N×N generalisation.
