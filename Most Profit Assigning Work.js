
var maxProfitAssignment = function(difficulty, profit, worker) {
    const n = difficulty.length;

    const jobs = [];

    for (let i = 0; i < n; i++) {
        jobs.push([difficulty[i], profit[i]]);
    }

    jobs.sort((a, b) => a[0] - b[0]);

    worker.sort((a, b) => a - b);

    let maxProfit = 0;
    let totalProfit = 0;
    let j = 0;

    for (let ability of worker) {
        while (j < n && jobs[j][0] <= ability) {
            maxProfit = Math.max(maxProfit, jobs[j][1]);
            j++;
        }

        totalProfit += maxProfit;
    }

    return totalProfit;
};


