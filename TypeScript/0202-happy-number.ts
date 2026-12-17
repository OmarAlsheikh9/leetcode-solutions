// Link: https://leetcode.com/problems/happy-number/
// Difficulty: Easy

// Solution 1
// Time Complexity: O(log n)
function isHappy(n: number): boolean {
    let set = new Set<number>();
    while(n){
        if(n===1) return true;
        if(set.has(n)) return false;
        set.add(n);
        n = getValue(n);
    }
    return true;
};

function getValue(n:number):number{
    let sum=0;
    while(n>0){
        sum+=Math.pow(n%10,2);
        n=Math.floor(n/10);
    }
    return sum;
}
