// Link: https://leetcode.com/problems/longest-valid-parentheses/
// Difficulty: Hard

// Solution 1
// Time Complexity: O(n)
function longestValidParentheses(s: string): number {
    let stk=new MyStack<number>(),longest=0;
    stk.push(-1);//as dummy value
    for(let i=0;i<s.length;i++){
        if(s[i]==="(") stk.push(i);
        else{
            stk.pop();
            if(stk.isEmpty()) stk.push(i);
            else  longest=Math.max(longest,i-stk.peek());
        }
    }
    return longest;
};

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
