// Link: https://leetcode.com/problems/find-peak-element/
// Difficulty: Medium

// Solution 1
// Time Complexity: O(n)
function findPeakElement(nums: number[]): number {
    // time o(n) bruteForce
    for(let i=0;i<nums.length;i++){
        let before = i!==0?nums[i-1]:-Infinity;
        let after = i!==nums.length-1?nums[i+1]:-Infinity;
        if(nums[i]>before&&nums[i]>after) return i;
    }
};

// Solution 2
// Time Complexity: O(log n)
function findPeakElement2(nums: number[]): number {
    let left=0,right=nums.length-1;
    while(left<right){
        let mid = Math.floor((left+right)/2);
        if(nums[mid]<nums[mid+1]) left=mid+1;
        else right=mid;
    }
    return left;
};
