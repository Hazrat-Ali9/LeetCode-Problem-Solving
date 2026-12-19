var flipgame = function(fronts, backs) {
    const same = new Set();


    for (let i = 0; i < fronts.length; i++) {
        if (fronts[i] === backs[i]) {
            same.add(fronts[i]);
        }
    }

    let answer = Infinity;

    for (let i = 0; i < fronts.length; i++) {
        if (!same.has(fronts[i])) {
            answer = Math.min(answer, fronts[i]);
        }

        if (!same.has(backs[i])) {
            answer = Math.min(answer, backs[i]);
        }
    }

    return answer === Infinity ? 0 : answer;
};

