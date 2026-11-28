// Link: https://leetcode.com/problems/next-permutation/
// Difficulty: Medium

// Solution 1
// Time Complexity: O(n)
/**
 Do not return anything, modify nums in-place instead.
 */
function nextPermutation(nums: number[]): void {
    let pivot=nums.length-2;
    while(pivot>=0&&nums[pivot]>=nums[pivot+1])
        pivot--;
    // swap if there is pivot 
    if(pivot>=0){
        let firstBiggest=nums.length-1;
        while(nums[pivot]>=nums[firstBiggest])
            firstBiggest--;
        swap(nums,pivot,firstBiggest);
    }
    // reverse window
    for(let start=pivot+1,end=nums.length-1;start<=end;start++,end--)
      swap(nums,start,end);
    return;
};

function swap(arr:number[],pos1:number,pos2:number):void{
    let temp = arr[pos1];
    arr[pos1]=arr[pos2];
    arr[pos2]=temp;
}
