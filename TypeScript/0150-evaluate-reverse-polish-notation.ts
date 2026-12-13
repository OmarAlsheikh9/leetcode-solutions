// Link: https://leetcode.com/problems/evaluate-reverse-polish-notation/
// Difficulty: Medium

// Solution 1
// Time Complexity: O(n)
function evalRPN(tokens: string[]): number {
    let stk=new MyStack<number>(),result=0;
    for(let i=0;i<tokens.length;i++){
        if(tokens[i]==="+"||tokens[i]==="-"||tokens[i]==="*"||tokens[i]==="/"){
            let secondNum=stk.pop(),firstNum=stk.pop();
            let value = getValue(firstNum,tokens[i],secondNum);
            stk.push(value);
        }
        else
            stk.push(Number(tokens[i]));
    }
    return stk.peek();
};

function getValue(first:number,operator:string,second:number):number{
    if(operator==='+') return first + second;
    else if(operator==='-') return first - second;
    else if(operator==='*') return first * second;
    else return Math.trunc(first/second);
}

class MyStack<T> {
    private items: T[] = [];
    constructor(){

    }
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
