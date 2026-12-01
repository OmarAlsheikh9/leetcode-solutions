// Link: https://leetcode.com/problems/maximum-subarray/
// Difficulty: Medium

// Solution 1
// Time Complexity: O(n)
function maxSubArray(nums: number[]): number {
    let cur = nums[0], best = nums[0];
    for (let i = 1; i < nums.length; i++) {
        cur = Math.max(nums[i], cur + nums[i]);
        best = Math.max(cur, best);
    }
    return best;
};

// Solution 2
// Time Complexity: O(n log n)
function maxSubArray2(nums: number[], start: number = 0, end: number = nums.length - 1): number {
  if (start === end)
    // base case
    return nums[start]!;

  let mid = Math.floor((start + end) / 2);
  let firstNums = maxSubArray2(nums, start, mid);
  let lastNums = maxSubArray2(nums, mid + 1, end);
  let middle = maxSubMiddle(nums, mid, start, end);
  return Math.max(firstNums, lastNums, middle);
}

function maxSubMiddle(nums: number[], mid: number, start: number, end: number): number {
  let sum = 0, maxFirst = -(10 ** 4);
  for (let i = mid; i != start - 1; i--) {
    sum += nums[i]!;
    maxFirst = Math.max(sum, maxFirst);
  }
  sum = 0;
  let maxLast = -(10 ** 4);
  for (let i = mid + 1; i <= end; i++) {
    sum += nums[i]!;
    maxLast = Math.max(sum, maxLast);
  }
  return maxFirst + maxLast;
}
