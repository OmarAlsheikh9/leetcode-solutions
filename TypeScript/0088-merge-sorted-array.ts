// Link: https://leetcode.com/problems/merge-sorted-array/
// Difficulty: Easy

// Solution 1
// Time Complexity: O(m + n)
/**
 Do not return anything, modify nums1 in-place instead.
 */
function merge(nums1: number[], m: number, nums2: number[], n: number): void {
    let idx1=0,idx2=0,i=0,result:number[]=new Array();
    while(i<m+n){
        let val1=idx1<m?nums1[idx1]:Number.MAX_SAFE_INTEGER;
        let val2=idx2<n?nums2[idx2]:Number.MAX_SAFE_INTEGER;
        let cur=Math.min(val1,val2);
        cur===val1?idx1++:idx2++;
        result.push(cur);
        i++;
    }
    for(let j=0;j<m+n;j++)
        nums1[j]=result[j];
};

// Solution 2
// Time Complexity: O((m + n) log(m + n))
function merge2(nums1: number[], m: number, nums2: number[], n: number): void {
    for (let j = 0, i = m; j < n; j++) {
        nums1[i] = nums2[j]!;
        i++;
    }
    nums1.sort((a, b) => a - b);
}
