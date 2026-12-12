var rankTeams = function(votes) {
    const teams = votes[0].split("");
    const n = teams.length;

    const count = {};

    for (let team of teams) {
        count[team] = Array(n).fill(0);
    }

    for (let vote of votes) {
        for (let i = 0; i < n; i++) {
            count[vote[i]][i]++;
        }
    }

    teams.sort((a, b) => {
        for (let i = 0; i < n; i++) {
            if (count[a][i] !== count[b][i]) {
                return count[b][i] - count[a][i];
            }
        }

        return a.localeCompare(b);
    });

    return teams.join("");
};

