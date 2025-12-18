function knightMoves(start, end) {

    function getMoves(x, y) {
        const directions = [
            [1, 2], [2, 1], [-1, 2], [-2, 1],
            [1, -2], [2, -1], [-1, -2], [-2, -1]
        ];

        let moves = [];

        for (let [dx, dy] of directions) {
            let newX = x + dx;
            let newY = y + dy;

            if (newX >= 0 && newX < 8 && newY >= 0 && newY < 8) {
                moves.push([newX, newY]);
            }
        }
        return moves;
    }

    const queue = [[start]];
    const visited = new Set();
    visited.add(start.toString());

    while (queue.length > 0) {
        const path = queue.shift();
        const [cx, cy] = path[path.length - 1];

        if (cx === end[0] && cy === end[1]) {
            const movesCount = path.length-1;
            console.log(`You made it in ${movesCount} moves.`)
            return console.log("Here is your path:", path);
        }

        const nextMoves = getMoves(cx, cy);

        for (let move of nextMoves) {
            const key = move.toString();
            if (!visited.has(key)) {
                visited.add(key);
                queue.push([...path, move]);
            }
        }
    }
}

console.log(knightMoves([3,3],[4,3]));
