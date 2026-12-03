// Link: https://leetcode.com/problems/climbing-stairs/
// Difficulty: Easy

// Solution 1
// Time Complexity: O(n)
const memozation: number[] = new Array(50).fill(0);

function climbStairs(n: number): number {
    if (n <= 2)
        return n;
    if (memozation[n] === 0)
        memozation[n] = climbStairs(n - 1) + climbStairs(n - 2);
    return memozation[n]!;
}
