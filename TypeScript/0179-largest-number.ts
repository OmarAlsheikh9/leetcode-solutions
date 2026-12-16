// Link: https://leetcode.com/problems/largest-number/
// Difficulty: Medium

// Solution 1
// Time Complexity: O(n log n * k)
function largestNumber(nums: number[]): string {
    let numsStr = nums.map(num=>num.toString());
    numsStr.sort((a,b)=>{
        let order1 = a+b,order2=b+a;
        if(order1>order2) return -1;
        else if(order1<order2) return 1;
        return 0;
    });
    if(numsStr[0]==="0")
        return "0";
    return numsStr.join("");
};
