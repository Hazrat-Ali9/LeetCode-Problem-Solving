var deckRevealedIncreasing = function(deck) {
    deck.sort((a, b) => a - b);

    let n = deck.length;
    let result = new Array(n);

    let queue = [];

    for (let i = 0; i < n; i++) {
        queue.push(i);
    }

    let front = 0;

    for (let card of deck) {
        let index = queue[front++];

        result[index] = card;

        if (front < queue.length) {
            queue.push(queue[front]);
            front++;
        }
    }

    return result;
};

