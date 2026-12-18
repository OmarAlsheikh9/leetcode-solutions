// Link: https://leetcode.com/problems/kth-largest-element-in-an-array/
// Difficulty: Medium

// Solution 1
// Time Complexity: O(n log n)
function findKthLargest(nums: number[], k: number): number {
    // using sorting
    nums.sort((a,b)=>b-a);
    return nums[k-1];
};

// Solution 2
// Time Complexity: O(n log n)
function findKthLargest2(nums: number[], k: number): number {
    // using Heap
    let numsHeap = new MyHeap<number>((a,b)=>a>b);
    for(const element of nums) numsHeap.push(element);
    let result=0;
    while(k--) result=numsHeap.pop();
    return result;
};

class MyHeap<T> {
    private heap: T[] = [];

    // Default comparator produces a Min-Heap (a < b)
    constructor(private compare: (a: T, b: T) => boolean = (a, b) => a < b) {}

    public peek(): T | undefined {
        return this.heap[0];
    }

    public size(): number {
        return this.heap.length;
    }

    public isEmpty(): boolean {
        return this.heap.length === 0;
    }

    public push(value: T): void {
        this.heap.push(value);
        this.heapifyUp(this.heap.length - 1);
    }

    public pop(): T | undefined {
        if (this.isEmpty()) return undefined;
        if (this.size() === 1) return this.heap.pop();

        const top = this.heap[0];
        this.heap[0] = this.heap.pop()!;
        this.heapifyDown(0);
        return top;
    }

    private heapifyUp(index: number): void {
        while (index > 0) {
            const parentIndex = Math.floor((index - 1) / 2);
            
            // If child and parent satisfy ordering condition, stop
            if (!this.compare(this.heap[index], this.heap[parentIndex])) break;

            this.swap(index, parentIndex);
            index = parentIndex;
        }
    }

    private heapifyDown(index: number): void {
        const length = this.heap.length;

        while (true) {
            let target = index;
            const left = 2 * index + 1;
            const right = 2 * index + 2;

            if (left < length && this.compare(this.heap[left], this.heap[target])) {
                target = left;
            }
            if (right < length && this.compare(this.heap[right], this.heap[target])) {
                target = right;
            }

            if (target === index) break; // Heap property restored

            this.swap(index, target);
            index = target;
        }
    }

    private swap(i: number, j: number): void {
        const temp = this.heap[i];
        this.heap[i] = this.heap[j];
        this.heap[j] = temp;
    }
}
