// Link: https://leetcode.com/problems/valid-anagram/
// Difficulty: Easy

// Solution 1
// Time Complexity: O(n)
function isAnagram(s: string, t: string): boolean {
    let mp1 = getCountLetters(s), mp2 = getCountLetters(t);
    return compareMaps(mp1, mp2);
};

function getCountLetters(str: string): Map<string, number> {
    let mp = new Map<string, number>();
    for (let i = 0; i < str.length; i++)
        mp.set(str[i], (mp.get(str[i]) || 0) + 1);
    return mp;
}

function compareMaps(mp1: Map<string, number>, mp2: Map<string, number>): boolean {
    if (mp1.size !== mp2.size)
        return false;
    for (const [key, value] of mp1)
        if (!mp2.has(key) || mp2.get(key) !== value)
            return false;
    return true;
}
