// Link: https://leetcode.com/problems/first-missing-positive/
// Difficulty: Hard

// Solution 1
// Time Complexity: O(n)
function firstMissingPositive(nums: number[]): number {
    let numbers = new Set<number>(nums);
    for(let i=1;true;i++){
        if(!numbers.has(i))
            return i;
    }
};
