// Link: https://leetcode.com/problems/contains-duplicate-ii/
// Difficulty: Easy

// Solution 1
// Time Complexity: O(n log n)
function containsNearbyDuplicate(nums: number[], k: number): boolean {
    let mp = fillMap(nums);
    for(let i=0;i<nums.length;i++){
        let cur=nums[i],start=i+1,end=i+k;
        let indexes = mp.get(cur);
        if(isExist(start,end,indexes))
            return true;
    }
    return false; 
};

function fillMap(nums:number[]):Map<number,number[]>{
    let mp = new Map<number,number[]>();
    for(let i=0;i<nums.length;i++){
        let element = nums[i],array:number[]=new Array();
        if(mp.has(element))
            array = mp.get(element);
        array.push(i);
        mp.set(element,array)
    }
    return mp;
}

function isExist(start:number,end:number,indexes:number[]):boolean{
    let left =0,right=indexes.length-1;
    while(left<=right){
        let mid = Math.trunc((left+right)/2);
        if(indexes[mid]>=start&&indexes[mid]<=end)
            return true;
        else if(indexes[mid]<start)
            left=mid+1;
        else
            right=mid-1;
    }
    return false;
}

// Solution 2
// Time Complexity: O(n)
function containsNearbyDuplicate2(nums: number[], k: number): boolean {
    let mp = new Map<number,number>();
    for(let i=0;i<nums.length;i++){
        let cur=nums[i];
        if(mp.has(cur)&&Math.abs(i-mp.get(cur))<=k)
            return true;
        mp.set(cur,i);
    }
    return false; 
};
