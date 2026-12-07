class Solution {
    /**
     * @param {string[]} operations
     * @return {number}
     */
    calPoints(operations) {
        let stack = [];
        
        for (const op of operations) {
            if (op === "+") {
                const first = stack.pop();
                const second = stack[stack.length - 1];
                stack.push(first);
                stack.push(first + second);
            } else if (op === "D") {
                const top = stack[stack.length - 1];
                stack.push(top * 2);
            } else if (op === "C") {
                stack.pop();
            } else {
                stack.push(Number(op));
            }
        }

        return stack.reduce((acc, curr) => acc + curr, 0);
    }
}
