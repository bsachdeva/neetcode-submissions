class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    checkValidString(s) {
        let open = [];
        let stars = [];

        for (let i = 0; i < s.length; i++) {
            if (s[i] === "(") {
                open.push(i);
            }
            else if (s[i] === "*") {
                stars.push(i);
            }
            else {
                if (open.length > 0) {
                    open.pop();
                }
                else if (stars.length > 0) {
                    stars.pop();
                }
                else {
                    return false;
                }
            }
        }

        while (open.length > 0 && stars.length > 0) {
            if (open.pop() > stars.pop()) {
                return false;
            }
        }

        return open.length === 0;
    }
}
