var canReorderDoubled = function(arr) {
    const map = new Map();

    for (let num of arr) {
        map.set(num, (map.get(num) || 0) + 1);
    }

    arr.sort((a, b) => Math.abs(a) - Math.abs(b));

    for (let num of arr) {
        if (map.get(num) === 0) continue;

        const double = num * 2;

        if (!map.has(double) || map.get(double) === 0) {
            return false;
        }

        map.set(num, map.get(num) - 1);
        map.set(double, map.get(double) - 1);
    }

    return true;
};


