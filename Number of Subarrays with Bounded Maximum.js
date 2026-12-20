var numSubarrayBoundedMax = function(nums, left, right) {
    function count(bound) {
        let result = 0;
        let current = 0;

        for (let num of nums) {
            if (num <= bound) {
                current++;
            } else {
                current = 0;
            }

            result += current;
        }

        return result;
    }

    return count(right) - count(left - 1);
};

