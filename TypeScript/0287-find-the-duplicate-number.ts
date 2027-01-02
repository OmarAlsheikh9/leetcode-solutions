// Link: https://leetcode.com/problems/find-the-duplicate-number/
// Difficulty: Medium

// Solution 1
// Time Complexity: O(n)
function findDuplicate(nums: number[]): number {
    let set = new Set<number>();

    for (let i = 0; i < nums.length; i++) {
        if (set.has(nums[i])) return nums[i];
        set.add(nums[i]);
    }
};
