// Link: https://leetcode.com/problems/missing-number/
// Difficulty: Easy

// Solution 1
// Time Complexity: O(n log n)
function missingNumber(nums: number[]): number {
    nums.sort((a, b) => a - b);
    for (let num = 0; num <= nums.length; num++) {
        if (nums[num] !== num) return num;
    }
};

// Solution 2
// Time Complexity: O(n)
function missingNumber2(nums: number[]): number {
    let n = nums.length;
    let expectedSum = n * (n + 1) / 2, actualSum = 0;
    for (const num of nums)
        actualSum += num;
    return expectedSum - actualSum;
};
