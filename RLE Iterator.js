var RLEIterator = function(encoding) {
    this.encoding = encoding;
    this.index = 0;
};

RLEIterator.prototype.next = function(n) {
    while (this.index < this.encoding.length) {

        let count = this.encoding[this.index];

        if (count >= n) {
            this.encoding[this.index] -= n;

            return this.encoding[this.index + 1];
        }

        n -= count;
        this.index += 2;
    }

    return -1;
};

