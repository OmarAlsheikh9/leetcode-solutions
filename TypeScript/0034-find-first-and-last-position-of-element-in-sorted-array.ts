// Link: https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/
// Difficulty: Medium

// Solution 1
// Time Complexity: O(log n)
function searchRange(nums: number[], target: number): number[] {
    return [binarySearch(nums,target,"first"),binarySearch(nums,target,"last")]
   
};

function binarySearch(nums:number[],target:number,type:string):number{
    let start=0,end=nums.length-1,result=-1,mid=0;
    while(start<=end){
        mid=Math.trunc((start+end)/2);
        if(nums[mid]>target) end=mid-1;
        else if(nums[mid]<target) start=mid+1;
        else{
            result=mid;
            if(type==="first") end=mid-1;
            else if(type==="last") start=mid+1;
        }
    }
    return result;
}
