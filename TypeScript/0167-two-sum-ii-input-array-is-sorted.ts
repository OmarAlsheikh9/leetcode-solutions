// Link: https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/
// Difficulty: Medium

// Solution 1
// Time Complexity: O(n)
function twoSum(numbers: number[], target: number): number[] {
    let mp = new Map<number,number>();
    for(let i=0;i<numbers.length;i++)
        mp.set(numbers[i],i);
    
    for(let i=0;i<numbers.length;i++){
        let need = target - numbers[i];
        if(mp.has(need)&&mp.get(need)>i)
            return [i+1,mp.get(need)+1];
    }
    return [];
};

// Solution 2
// Time Complexity: O(n)
function twoSum2(numbers: number[], target: number): number[] {
    let left=0,right=numbers.length-1,curSum=0;
    while(left<right&&left<numbers.length&&right>0){
        curSum=numbers[left]+numbers[right];
        if(curSum===target)
            return [left+1,right+1];
        else if(curSum>target)
            right--;
        else
            left++;
    }
};
