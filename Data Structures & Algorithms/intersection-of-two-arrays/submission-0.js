class Solution {
    /**
     * @param {number[]} nums1
     * @param {number[]} nums2
     * @return {number[]}
     */
    intersection(nums1, nums2) {
        let freq = new Map();
        let result = [];

        for (const num of nums1) {
            freq.set(num, true);
        }

        for (const num of nums2) {
            if (freq.has(num) && freq.get(num) === true) {
                result.push(num);
                freq.set(num, false);
            }
        }

        return result;
    }
}
