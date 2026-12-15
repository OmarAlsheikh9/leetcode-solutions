// Link: https://leetcode.com/problems/majority-element/
// Difficulty: Easy

// Solution 1
// Time Complexity: O(n log n)
function majorityElement(nums: number[]): number {
    nums.sort((a,b)=>a-b);
    let number=-1,count=-1;
    for(let i=0;i<nums.length;i++){
        let curNumber=nums[i],curCount=0;
        for(;i<nums.length&&nums[i]===curNumber;i++)
            curCount++;
        if(curCount>count)
            count=curCount,number=curNumber;
        i--;
    }
    return number;
};

// Solution 2
// Time Complexity: O(n log n)
function majorityElement2(nums: number[]): number {
    nums.sort((a,b)=>a-b);
    return nums[Math.floor(nums.length/2)];
};

// Solution 3
// Time Complexity: O(n)
function majorityElement3(nums: number[]): number {
    let candidate=0,count=0;
    for(const num of nums){
        if(count===0)
            candidate = num;
        if(num===candidate)
            count++;
        else
            count--;
    }
    return candidate;
};
