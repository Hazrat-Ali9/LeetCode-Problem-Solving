var isPossibleDivide = function(nums, k) {
    if (nums.length % k !== 0) {
        return false;
    }

    const map = new Map();

    for (let num of nums) {
        map.set(num, (map.get(num) || 0) + 1);
    }

    nums.sort((a, b) => a - b);

    for (let num of nums) {
        if (map.get(num) === 0) continue;

        for (let i = 0; i < k; i++) {
            const current = num + i;

            if (!map.has(current) || map.get(current) === 0) {
                return false;
            }

            map.set(current, map.get(current) - 1);
        }
    }

    return true;
};

