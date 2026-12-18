var robotSim = function(commands, obstacles) {

    const obstacleSet = new Set();

    for (let [x, y] of obstacles) {
        obstacleSet.add(`${x},${y}`);
    }

    const directions = [
        [0, 1],
        [1, 0],
        [0, -1],
        [-1, 0]
    ];

    let x = 0;
    let y = 0;
    let direction = 0;
    let maxDistance = 0;

    for (let command of commands) {

        if (command === -2) {
            direction = (direction + 3) % 4;
        }

        else if (command === -1) {
            direction = (direction + 1) % 4;
        }

        else {
            for (let i = 0; i < command; i++) {
                const nx = x + directions[direction][0];
                const ny = y + directions[direction][1];

                if (obstacleSet.has(`${nx},${ny}`)) {
                    break;
                }

                x = nx;
                y = ny;

                maxDistance = Math.max(
                    maxDistance,
                    x * x + y * y
                );
            }
        }
    }

    return maxDistance;
};

