var maxIncreaseKeepingSkyline = function(grid) {
    let n = grid.length;

    let rowMax = new Array(n).fill(0);
    let colMax = new Array(n).fill(0);

    for (let r = 0; r < n; r++) {
        for (let c = 0; c < n; c++) {
            rowMax[r] = Math.max(rowMax[r], grid[r][c]);
            colMax[c] = Math.max(colMax[c], grid[r][c]);
        }
    }

    let total = 0;

    for (let r = 0; r < n; r++) {
        for (let c = 0; c < n; c++) {
            let maxHeight = Math.min(rowMax[r], colMax[c]);

            total += maxHeight - grid[r][c];
        }
    }

    return total;
};

