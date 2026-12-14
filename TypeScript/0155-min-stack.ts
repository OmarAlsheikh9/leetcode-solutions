// Link: https://leetcode.com/problems/min-stack/
// Difficulty: Medium

// Solution 1
// Time Complexity: O(1) for all operations
class MinStack {
    private array: number[];
    private minStack: number[];

    constructor() {
        this.array = [];
        this.minStack = [];
    }

    push(val: number): void {
        this.array.push(val);
        if (this.minStack.length === 0 || val <= this.minStack[this.minStack.length - 1]!)
            this.minStack.push(val);
    }

    pop(): void {
        const val = this.array.pop();
        if (val === this.minStack[this.minStack.length - 1])
            this.minStack.pop();
    }

    top(): number {
        return this.array[this.array.length - 1]!;
    }

    getMin(): number {
        return this.minStack[this.minStack.length - 1]!;
    }
}

// Solution 2
// Time Complexity: O(1) for all operations
class MinStackNode {
    val: number;
    min: number;
    next: MinStackNode | null;

    constructor(val: number, min: number, next: MinStackNode | null = null) {
        this.val = val;
        this.min = min;
        this.next = next;
    }
}

class MinStack2 {
    private head: MinStackNode | null;

    constructor() {
        this.head = null;
    }

    push(val: number): void {
        if (!this.head) this.head = new MinStackNode(val, val, null);
        else this.head = new MinStackNode(val, Math.min(val, this.head.min), this.head);
    }

    pop(): void {
        if (this.head) this.head = this.head.next;
    }

    top(): number | null {
        return this.head ? this.head.val : null;
    }

    getMin(): number | null {
        return this.head ? this.head.min : null;
    }
}
