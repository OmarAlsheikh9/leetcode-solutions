// Link: https://leetcode.com/problems/length-of-last-word/
// Difficulty: Easy

// Solution 1
// Time Complexity: O(n)
function lengthOfLastWord(s: string): number {
    let result = 0;
    let firstLetter = false;
    for (let i = s.length - 1; i !== -1; i--) {
        if (s[i] === ' ') {
            if (firstLetter)
                break;
            continue;
        }
        result++;
        firstLetter = true;
    }
    return result;
}
