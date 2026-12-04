// Link: https://leetcode.com/problems/sort-colors/
// Difficulty: Medium

// Solution 1
// Time Complexity: O(n)
function sortColors(nums: number[]): void {
    let count:number[]=new Array(3).fill(0);
    for(let i=0;i<nums.length;i++)
        count[nums[i]]++;
    for(let i=0,k=0;i<=2;i++)
        for(let j=1;j<=count[i];j++)
            nums[k++]=i;
};
