/**
 * @param {number[][]} img1
 * @param {number[][]} img2
 * @return {number}
 */
var largestOverlap = function(img1, img2) {
    const n = img1.length;
    let maxOverlap = 0;

    for (let dx = -n + 1; dx < n; dx++) {
        for (let dy = -n + 1; dy < n; dy++) {
            let overlap = 0;

            for (let i = 0; i < n; i++) {
                for (let j = 0; j < n; j++) {
                    const x = i + dx;
                    const y = j + dy;

                    if (
                        x >= 0 && x < n &&
                        y >= 0 && y < n &&
                        img1[i][j] === 1 &&
                        img2[x][y] === 1
                    ) {
                        overlap++;
                    }
                }
            }

            maxOverlap = Math.max(maxOverlap, overlap);
        }
    }

    return maxOverlap;
};

