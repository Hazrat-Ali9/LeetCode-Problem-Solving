var Solution = function(rects) {
    this.rects = rects;
    this.prefixSum = [];

    let total = 0;

    for (let rect of rects) {
        const [x1, y1, x2, y2] = rect;

        const points = (x2 - x1 + 1) * (y2 - y1 + 1);

        total += points;
        this.prefixSum.push(total);
    }

    this.total = total;
};

Solution.prototype.pick = function() {
    const random = Math.floor(Math.random() * this.total) + 1;

    let left = 0;
    let right = this.prefixSum.length - 1;

    while (left < right) {
        const mid = Math.floor((left + right) / 2);

        if (this.prefixSum[mid] < random) {
            left = mid + 1;
        } else {
            right = mid;
        }
    }

    const rect = this.rects[left];
    const [x1, y1, x2, y2] = rect;

    const width = x2 - x1 + 1;
    const height = y2 - y1 + 1;

    const offset = random - (left === 0 ? 0 : this.prefixSum[left - 1]);

    const x = x1 + (offset - 1) % width;
    const y = y1 + Math.floor((offset - 1) / width);

    return [x, y];
};

