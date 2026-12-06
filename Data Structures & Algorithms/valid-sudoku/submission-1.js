class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board) {
        let numSet = new Set();
        for (let row = 0; row < 9; row++) {
            numSet.clear();
            for (let j = 0; j < 9; j++) {
                if (board[row][j] === ".") {
                    continue;
                }
                
                if (numSet.has(board[row][j])) {
                    return false;
                }
                numSet.add(board[row][j]);
            }
        }

        for (let col = 0; col < 9; col++) {
            numSet.clear();
            for (let i = 0; i < 9; i++) {
                if (board[i][col] === ".") {
                    continue;
                }
                
                if (numSet.has(board[i][col])) {
                    return false;
                }
                numSet.add(board[i][col]);
            }
        }

        for (let boxRow = 0; boxRow < 3; boxRow++) {
            for (let boxCol = 0; boxCol < 3; boxCol++) {

                numSet.clear();
                for (let i = 0; i < 3; i++) {
                    for (let j = 0; j < 3; j++) {
                        // let current = board[i + (3 * (Math.floor(box / 3)))][j + 3 * (box % 3)];
                        let current = board[i + 3 * boxRow][j + 3 * boxCol];
                        if (current === ".") {
                            continue;
                        }

                        if (numSet.has(current)) {
                            return false;
                        }
                        numSet.add(current);
                    }
                }
            }
        }

        return true;
    }
}
