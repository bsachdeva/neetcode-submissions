class NumMatrix {
    /**
     * @param {number[][]} matrix
     */
    constructor(matrix) {
        
        const m = matrix.length;
        const n = matrix[0].length;

        let sumMatrix = Array.from({ length: m }, () => new Array(n).fill(0));
        sumMatrix[0][0] = matrix[0][0];
        for (let j = 1; j < n; j++) {
            sumMatrix[0][j] += sumMatrix[0][j-1] + matrix[0][j];
        }

        for (let i = 1; i < m; i++) {
            sumMatrix[i][0] += sumMatrix[i-1][0] + matrix[i][0];
            for (let j = 1; j < n; j++) {
                sumMatrix[i][j] += sumMatrix[i-1][j] + matrix[i][j] + sumMatrix[i][j-1] - sumMatrix[i-1][j-1];
            }
        }

        this.sumMatrix = sumMatrix;

    }

    /**
     * @param {number} row1
     * @param {number} col1
     * @param {number} row2
     * @param {number} col2
     * @return {number}
     */
    sumRegion(row1, col1, row2, col2) {
        let sum = this.sumMatrix[row2][col2];
        if (row1 > 0) {
            sum -= this.sumMatrix[row1-1][col2];
        }
        if (col1 > 0) {
            sum -= this.sumMatrix[row2][col1-1];
        }
        if (row1 > 0 && col1 > 0) {
            sum += this.sumMatrix[row1-1][col1-1];
        }
        return sum;
    }
}

/**
 * Your NumMatrix object will be instantiated and called as such:
 * var obj = new NumMatrix(matrix)
 * var param_1 = obj.sumRegion(row1,col1,row2,col2)
 */
