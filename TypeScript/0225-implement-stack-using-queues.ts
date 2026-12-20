// Link: https://leetcode.com/problems/implement-stack-using-queues/
// Difficulty: Easy

class QueueNode<T> {
    public value: T;
    public next: QueueNode<T> | null = null;

    constructor(value: T) {
        this.value = value;
    }
}

class MyQueueLinkedList<T> {
    private head: QueueNode<T> | null = null;
    private tail: QueueNode<T> | null = null;
    private length: number = 0;

    enqueue(element: T): void {
        const newNode = new QueueNode(element);

        if (this.isEmpty()) {
            this.head = newNode;
            this.tail = newNode;
        } else {
            this.tail!.next = newNode;
            this.tail = newNode;
        }

        this.length++;
    }
    dequeue(): T | undefined {
        if (this.isEmpty()) {
            return undefined;
        }

        const removedNode = this.head!;
        this.head = this.head!.next;
        this.length--;
        if (this.isEmpty()) {
            this.tail = null;
        }

        return removedNode.value;
    }
    peek(): T | undefined {
        return this.head ? this.head.value : undefined;
    }
    isEmpty(): boolean {
        return this.length === 0;
    }
    size(): number {
        return this.length;
    }
    clear(): void {
        this.head = null;
        this.tail = null;
        this.length = 0;
    }
}

// Solution 1
// Time Complexity: push O(n), pop/top/empty O(1)
class MyStack {
    private queue:MyQueueLinkedList<number>;

    constructor() {
        this.queue=new MyQueueLinkedList();
    }

    push(x: number): void {
        let temp=new MyQueueLinkedList<number>();
        while(!this.queue.isEmpty()) temp.enqueue(this.queue.dequeue());
        this.queue.enqueue(x);
        while(!temp.isEmpty()) this.queue.enqueue(temp.dequeue());
    }
    pop(): number {
        return this.queue.dequeue();
    }
    top(): number {
        return this.queue.peek();
    }
    empty(): boolean {
        return this.queue.isEmpty();
    }
}

// Solution 2
// Time Complexity: push O(n), pop/top/empty O(1)
class MyStack2 {
    private queue:MyQueueLinkedList<number>;

    constructor() {
        this.queue=new MyQueueLinkedList();
    }

    push(x: number): void {
        this.queue.enqueue(x);
        let times = this.queue.size() -1;
        while(times--){
            let front = this.queue.dequeue();
            this.queue.enqueue(front);
        }
    }
    pop(): number {
        return this.queue.dequeue();
    }
    top(): number {
        return this.queue.peek();
    }
    empty(): boolean {
        return this.queue.isEmpty();
    }
}
