// Link: https://leetcode.com/problems/implement-queue-using-stacks/
// Difficulty: Easy

// Solution 1
// Time Complexity: push/empty O(1), pop/peek O(n)
// using two stacks
class MyStack<T> {
    private items: T[] = [];
    push(element: T): void {
        this.items.push(element);
    }
    pop(): T | undefined {
        return this.items.pop();
    }
    peek(): T | undefined {
        return this.items[this.items.length - 1];
    }
    isEmpty(): boolean {
        return this.items.length === 0;
    }
    size(): number {
        return this.items.length;
    }
    clear(): void {
        this.items = [];
    }
}

class MyQueue {
    private stkElements:MyStack<number>;
    private secondStk:MyStack<number>;
    constructor() {
        this.stkElements=new MyStack();
        this.secondStk=new MyStack();
    }

    push(x: number): void { 
        this.stkElements.push(x);
    }

    pop(): number {
        if(this.empty()) return null;
        while(!this.stkElements.isEmpty()) this.secondStk.push(this.stkElements.pop());
        let element = this.secondStk.pop();
        while(!this.secondStk.isEmpty()) this.stkElements.push(this.secondStk.pop());
        return element;
    }

    peek(): number {
        if(this.empty()) return null;
        while(!this.stkElements.isEmpty()) this.secondStk.push(this.stkElements.pop());
        let element=this.secondStk.peek();
        while(!this.secondStk.isEmpty()) this.stkElements.push(this.secondStk.pop());
        return element;
    }

    empty(): boolean {
        return this.stkElements.isEmpty();
    }
}
