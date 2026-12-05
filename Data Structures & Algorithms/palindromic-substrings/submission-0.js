class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    countSubstrings(s) {
        let count = 0;

        const expandAroundCenter = (s, start, end) => {
            let count = 0;
            while (start >= 0 && end < s.length && s[start] === s[end]) {
                count++;
                start--;
                end++;
            }
            return count;
        }
        for (let i = 0; i < s.length; i++) {
            count += expandAroundCenter(s, i, i);
            count += expandAroundCenter(s, i, i + 1);
        }

        return count;
    }
}
