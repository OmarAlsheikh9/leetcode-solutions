// Link: https://leetcode.com/problems/first-bad-version/
// Difficulty: Easy

// Solution 1
// Time Complexity: O(log n)
/**
 * The knows API is defined in the parent class Relation.
 * isBadVersion(version: number): boolean {
 *     ...
 * };
 */
var solution = function (isBadVersion: any) {

    return function (n: number): number {
        // using binary search
        let left = 1, right = n;
        while (left < right) {
            const mid = Math.floor((left + right) / 2);
            if (isBadVersion(mid)) right = mid;
            else left = mid + 1;
        }
        return left;
    };
};
