var findBestValue = function(arr, target) {
    let left = 0;
    let right = Math.max(...arr);

    while (left < right) {
        let mid = Math.floor((left + right) / 2);

        let sum = 0;

        for (let num of arr) {
            sum += Math.min(num, mid);
        }

        if (sum < target) {
            left = mid + 1;
        } else {
            right = mid;
        }
    }

    let sum1 = 0;
    let sum2 = 0;

    for (let num of arr) {
        sum1 += Math.min(num, left);
        sum2 += Math.min(num, left - 1);
    }

    return Math.abs(sum1 - target) < Math.abs(sum2 - target)
        ? left
        : left - 1;
};

