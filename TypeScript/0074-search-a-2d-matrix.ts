// Link: https://leetcode.com/problems/search-a-2d-matrix/
// Difficulty: Medium

// Solution 1
// Time Complexity: O(log(m * n))
function searchMatrix(matrix: number[][], target: number): boolean {
    let targetArrayIdx = getTargetArray(matrix,target);
    let isExist = binarySearch(matrix[targetArrayIdx],target);
    return isExist;
};

function getTargetArray(matrix:number[][],target:number):number{
    let start=0,end=matrix.length-1,mid=0;
    while(start<=end){
        mid=Math.trunc((start+end)/2);
        let firstItem=matrix[mid][0];
        let lastItem=matrix[mid][matrix[mid].length-1];
        if(target>=firstItem&&target<=lastItem) break;
        else if(target<firstItem) end=mid-1;
        else start=mid+1;
    }
    return mid;
}

function binarySearch(arr:number[],target:number):boolean{
    let start=0,end=arr.length-1,mid;
    while(start<=end){
        mid=Math.trunc((start+end)/2);
        if(arr[mid]===target) return true;
        else if(arr[mid]>target) end=mid-1;
        else start=mid+1;
    }
    return false;
}
