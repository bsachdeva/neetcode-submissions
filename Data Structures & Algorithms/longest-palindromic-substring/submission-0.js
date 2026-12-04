class Solution {
    /**
     * @param {string} s
     * @return {string}
     */
    longestPalindrome(s) {
        let longest = '';

        const expandAroundCenter = (s, left, right) => {
            while (left >= 0 && right < s.length && s[left] === s[right]) {
                left--;
                right++;
            }
            return s.substring(left+1, right);
        }
        for (let i = 0; i < s.length; i++) {
            let oddPalin = expandAroundCenter(s, i, i);
            let evenPalin = expandAroundCenter(s, i, i+1);

            if (oddPalin.length > longest.length) {
                longest = oddPalin;
            }
            if (evenPalin.length > longest.length) {
                longest = evenPalin;
            }
        }
        return longest;
    }

    
}
