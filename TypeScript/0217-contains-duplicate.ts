// Link: https://leetcode.com/problems/contains-duplicate/
// Difficulty: Easy

// Solution 1
// Time Complexity: O(n)
function containsDuplicate(nums: number[]): boolean {
    let uniqueNumbers = new Set<number>(nums);
    return uniqueNumbers.size < nums.length;
};

// Solution 2
// Time Complexity: O(n)
function containsDuplicate2(nums: number[]): boolean {
    let mp = new Set<number>();
    for(let i=0;i<nums.length;i++){
        if(mp.has(nums[i]))
            return true;
        mp.add(nums[i]);
    }
    return false;
};

// Solution 3
// Time Complexity: O(n)
function containsDuplicate3(nums: number[]): boolean {
    let mp = new Map<number,boolean>();
    for(let i=0;i<nums.length;i++){
        if(mp.has(nums[i]))
            return true;
        mp.set(nums[i],true);
    }
    return false;
};
