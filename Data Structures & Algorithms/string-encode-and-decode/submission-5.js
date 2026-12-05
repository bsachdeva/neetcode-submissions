class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs) {
        // strs = ["3Hel{24}lo8"] "3Hello8"
        // Len5=HelloLen5=World
        // let header 
        // result = "5-5-4-3@AAAAABBBBBCCCCDDD"
        // result = header + concat
        
        const strlen = strs.length;
        if (strlen === 0) {
            return '';
        }
        let header = '';
        let concat = '';
        for (let i = 0; i < strlen - 1; i++) {
            header += strs[i].length + "-";
            concat += strs[i];
        }
        header += strs[strlen-1].length;
        concat += strs[strlen-1];
        const result = header + "@" + concat;
        return result;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    //5-4-3@AAAAABBBBCCC --> ["AAAAA", "BBBB", "CCC"]
    decode(str) {
        if (str.length === 0) {
            return [];
        }
        const idx = str.indexOf("@"); // 5
        const header = str.slice(0, idx); // 5-4-3
        const concat = str.slice(idx+1); // AAAAABBBBCCC
        const lengths = header.split("-"); // [5, 4, 3]
        const result = new Array(lengths.length).fill(""); // ["", "", ""]
        let index = 0;
        let start = 0;
        for (const size of lengths) {
            let len = Number(size);
            let substr = concat.slice(start, start+len);
            result[index] = substr;
            index++;
            start += len;
        }
        return result;

    }
}
