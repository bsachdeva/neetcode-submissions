class Solution {
    /**
     * @param {string} s
     * @return {string}
     */
    decodeString(s) {
        let stack = [];
        let prefixNum = 0;
        for (const char of s) {
            // cases: [, ], number, character
            if (char === "[") {
                // done with prefixNum - ready
                stack.push(prefixNum);
                stack.push(char);
                prefixNum = 0;
            } else if (!isNaN(char)) {
                prefixNum = prefixNum * 10 + parseInt(char, 10);
            } else if (char === "]") {
                let innerString = "";
                while (stack[stack.length - 1] !== "[") {
                    // no need to reverse
                    innerString = stack.pop() + innerString;
                }
                // stack[stack.length - 1] == "[" and we have a number before that
                stack.pop();
                let num = Number(stack.pop());
                for (let i = 0; i < num; i++) {
                    for (const ch of innerString) {
                        stack.push(ch);
                    }
                }
            } else {
                // we have an alphabetic character
                stack.push(char);
            }

        }

        return stack.join('');
    }
}
