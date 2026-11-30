// Link: https://leetcode.com/problems/search-insert-position/
// Difficulty: Easy

// Solution 1
// Time Complexity: O(log n)
function searchInsert(nums: number[], target: number): number {
  let start: number = 0,end: number = nums.length - 1,mid:number=0;
  while(start<=end){
    mid = Math.trunc((start+end)/2);
    if(nums[mid]! ===target)
      return mid;// if target exists in array 
    else if(nums[mid]!<target)
      start=mid+1;
    else
      end=mid-1;
  }
  // if not found we have three cases may be target in first or end or in middle
  if(nums[0]! > target)
    return 0;
  else if(nums[nums.length-1]! < target)
    return nums.length;
  // in middle
  else if(target!>nums[mid-1]! && target!<nums[mid]!)
    return mid;
  return mid+1;
}

// Solution 2
// Time Complexity: O(log n)
function searchInsert2(nums: number[], target: number): number {
    let left = 0;
    let right = nums.length - 1;

    while (left <= right) {
        const mid = Math.floor((left + right) / 2);

        if (nums[mid] === target) {
            return mid;
        } else if (nums[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    return left;
}
