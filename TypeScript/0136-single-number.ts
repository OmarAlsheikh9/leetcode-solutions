// Link: https://leetcode.com/problems/single-number/
// Difficulty: Easy

// Solution 1
// Time Complexity: O(n log n)
function singleNumber(nums: number[]): number {
    nums.sort((a, b) => a - b);
    if (nums.length === 1 || nums[0] !== nums[1])
        return nums[0]!;
    else if (nums[nums.length - 1] !== nums[nums.length - 2])
        return nums[nums.length - 1]!;
    for (let i = 1; i < nums.length - 1; i++)
        if (nums[i] !== nums[i - 1] && nums[i] !== nums[i + 1])
            return nums[i]!;
    return 0;
}

// Solution 2
// Time Complexity: O(n)
function singleNumber2(nums: number[]): number {
    const vec: number[] = new Array(61000).fill(0);
    let result = 0;
    for (let i = 0; i < nums.length; i++)
        vec[nums[i]! + 30000]!++;
    for (let i = 0; i < nums.length; i++)
        if (vec[nums[i]! + 30000] === 1) {
            result = nums[i]!;
            break;
        }
    return result;
}
