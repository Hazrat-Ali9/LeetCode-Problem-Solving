var isRobotBounded = function(instructions) {
    let x = 0;
    let y = 0;
    let direction = 0;

    const dx = [0, 1, 0, -1];
    const dy = [1, 0, -1, 0];

    for (let ch of instructions) {
        if (ch === 'G') {
            x += dx[direction];
            y += dy[direction];
        } 
        else if (ch === 'L') {
            direction = (direction + 3) % 4;
        } 
        else if (ch === 'R') {
            direction = (direction + 1) % 4;
        }
    }

 
    return (x === 0 && y === 0) || direction !== 0;
};

