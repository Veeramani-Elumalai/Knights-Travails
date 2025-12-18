# Knight Moves

This project finds the **shortest path a knight can take** on a chessboard from one square to another.

The chessboard is treated as an **8×8 grid** using coordinates like `[x, y]`.

---

## Function

### `knightMoves(start, end)`

- `start` → starting position (example: `[0, 0]`)
- `end` → target position (example: `[3, 3]`)

The function:

- Calculates valid knight moves
- Uses **Breadth-First Search (BFS)** to find the shortest path
- Returns all squares the knight visits

---

## Example

```js
knightMoves([0, 0], [3, 3]);
```
