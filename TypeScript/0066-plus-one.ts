// Link: https://leetcode.com/problems/plus-one/
// Difficulty: Easy

// Solution 1
// Time Complexity: O(n)
function plusOne(digits: number[]): number[] {
    let remainder = 1;
    for (let i = digits.length - 1; i !== -1 && remainder; i--) {
        if (digits[i] === 9) {
            digits[i] = 0;
            continue;
        }
        digits[i] += remainder % 10;
        remainder = Math.trunc(remainder / 10);
    }
    if (remainder)
        digits.unshift(1);
    return digits;
}
