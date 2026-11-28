// Link: https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/
// Difficulty: Easy

// Solution 1
// Time Complexity: O(n * m)
function strStr(haystack: string, needle: string): number {
    for (let i = 0; i < haystack.length; i++) {
        if (haystack[i] === needle[0] &&
            i + needle.length - 1 < haystack.length) {
            const s = haystack.substring(i, i + needle.length);
            if (s === needle)
                return i;
        }
    }
    return -1;
}
