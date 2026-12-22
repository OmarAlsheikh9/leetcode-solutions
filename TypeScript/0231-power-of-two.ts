// Link: https://leetcode.com/problems/power-of-two/
// Difficulty: Easy

// Solution 1
// Time Complexity: O(log n)
function isPowerOfTwo(n: number): boolean {
    let i = 0, cur = 0;
    while (n >= 1 && cur <= n) {
        cur = Math.pow(2, i);
        if (n === cur)
            return true;
        i++;
    }
    return false;
}
