class MyStack {
    constructor() {
        this.firstQ = [];
        this.secondQ = [];
    }

    /**
     * @param {number} x
     * @return {void}
     */
    push(x) {
        this.firstQ.push(x);
    }

    /**
     * @return {number}
     */
    pop() {
        while (this.firstQ.length > 1) {
            this.secondQ.push(this.firstQ.shift());
        }
        let result = this.firstQ.shift();
        // restore
        while (this.secondQ.length > 0) {
            this.firstQ.push(this.secondQ.shift());
        }
        return result;
    }

    /**
     * @return {number}
     */
    top() {
        let topElem = this.pop();
        this.firstQ.push(topElem);
        return topElem;
    }

    /**
     * @return {boolean}
     */
    empty() {
        return this.firstQ.length === 0;
    }
}

/**
 * Your MyStack object will be instantiated and called as such:
 * var obj = new MyStack()
 * obj.push(x)
 * var param_2 = obj.pop()
 * var param_3 = obj.top()
 * var param_4 = obj.empty()
 */
