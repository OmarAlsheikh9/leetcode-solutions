// Link: https://leetcode.com/problems/longest-consecutive-sequence/
// Difficulty: Medium

// Solution 1
// Time Complexity: O(n log n)
function longestConsecutive(nums: number[]): number {
    if(nums.length===0) return 0;
    nums.sort((a,b)=>a-b);
    let count=0,longestCount=0;
    for(let i=0;i<nums.length-1;i++){
        let num1=nums[i],num2=nums[i+1];
        if(num1===num2) continue;
        else if(num2===num1+1) count++;
        else{
            longestCount=Math.max(longestCount,count);
            count=0;
        } 
    }
    longestCount = Math.max(longestCount, count);
    return longestCount+1;
};
