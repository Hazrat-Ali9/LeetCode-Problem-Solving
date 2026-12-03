var reorderedPowerOf2 = function(n) {
    function countDigits(num) {
        const count = Array(10).fill(0);

        for (let digit of String(num)) {
            count[Number(digit)]++;
        }

        return count.join('');
    }

    const target = countDigits(n);

    for (let i = 0; i < 31; i++) {
        const power = 2 ** i;

        if (countDigits(power) === target) {
            return true;
        }
    }

    return false;
};


