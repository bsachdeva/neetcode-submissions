class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1, s2) {
        let freq = new Map();

        for (const ch of s1) {
            freq.set(ch, (freq.get(ch) || 0) + 1 );
        }
        let left = 0;
        let right = 0;

        while (left < s2.length && !freq.has(s2[left])) {
            left++;
        }
        right = left;
        while (left < s2.length) {

            if (freq.has(s2[right])) {
                freq.set(s2[right], freq.get(s2[right]) - 1);
            
                if (freq.get(s2[right]) === 0) {
                    freq.delete(s2[right]);
                }
                right++;
            } else {
                freq.set(s2[left], (freq.get(s2[left]) || 0) + 1 );
                left++;
            }

            if (freq.size === 0) {
                return true;
            }
        }
        return false;
    }
}
