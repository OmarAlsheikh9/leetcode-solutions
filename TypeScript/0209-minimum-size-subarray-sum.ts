// Link: https://leetcode.com/problems/minimum-size-subarray-sum/
// Difficulty: Medium

// Solution 1
// Time Complexity: O(n)
function minSubArrayLen(target: number, nums: number[]): number {
  let result = nums.length, isValid = false;
  let curSum = nums[0]!;
  for (let start = 0, end = 0; start <= end && start < nums.length && end < nums.length; ) {
    if (curSum < target) {
      end++;
      curSum += nums[end]!;
    }
    else {
      result = Math.min(result, end - start + 1);
      curSum -= nums[start]!;
      start++;
      isValid = true;
    }
  }
  return isValid ? result : 0;
}
