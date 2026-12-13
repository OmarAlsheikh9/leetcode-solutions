// Link: https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/
// Difficulty: Medium

// Solution 1
// Time Complexity: O(log n)
function findMin(nums: number[]): number {
    let left=0,right=nums.length-1,mid;
    while(left<right){
        mid=Math.trunc((left+right)/2);
        if(nums[mid]>nums[right])// right is smaller then go from left to right
            left=mid+1;
        else
            right=mid; // go from right to left
    }
    return nums[right];//left = right
}

// Solution 2
// Time Complexity: O(n + R)
function findMin2(nums: number[]): number {
    let freq:number[]=new Array(10001);
    for(let i=0;i<nums.length;i++)
        freq[nums[i]+5000]=1;
    for(let i=0;i<=10000;i++)
        if(freq[i]===1)
            return i-5000;
}

// Solution 3
// Time Complexity: O(n log n)
function findMin3(nums: number[]): number {
    nums.sort((a,b)=>a-b);
    return nums[0];
}
