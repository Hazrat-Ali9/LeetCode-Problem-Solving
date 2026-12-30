var alphabetBoardPath = function(target) {
    let result = "";
    let currRow = 0;
    let currCol = 0;

    for (let char of target) {
        let index = char.charCodeAt(0) - 'a'.charCodeAt(0);

        let targetRow = Math.floor(index / 5);
        let targetCol = index % 5;

        while (currRow > targetRow) {
            result += "U";
            currRow--;
        }

        while (currCol > targetCol) {
            result += "L";
            currCol--;
        }

        while (currRow < targetRow) {
            result += "D";
            currRow++;
        }

        while (currCol < targetCol) {
            result += "R";
            currCol++;
        }

        result += "!";

    }

    return result;
};

