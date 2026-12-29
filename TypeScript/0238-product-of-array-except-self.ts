// Link: https://leetcode.com/problems/product-of-array-except-self/
// Difficulty: Medium

// Solution 1
// Time Complexity: O(n^2)
function productExceptSelf(nums: number[]): number[] {
    let prefix: number[] = new Array(), posfix: number[] = new Array();
    // make prefix , postfix arrays
    let prefixCurValue = 1, postfixCurValue = 1;
    for (let i = 0; i < nums.length; i++) {
        prefixCurValue *= nums[i];
        prefix.push(prefixCurValue);
        postfixCurValue *= nums[nums.length - 1 - i];
        posfix.unshift(postfixCurValue);
    }
    // make result
    let result: number[] = [];
    for (let i = 0; i < nums.length; i++) {
        let prefixValue = 1, postfixValue = 1;
        if (i - 1 >= 0) // if there value of prefix
            prefixValue = prefix[i - 1];
        if (i + 1 < nums.length)
            postfixValue = posfix[i + 1];
        result.push(prefixValue * postfixValue);
    }
    return result;
}
