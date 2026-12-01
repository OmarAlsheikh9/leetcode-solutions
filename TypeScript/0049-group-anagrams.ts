// Link: https://leetcode.com/problems/group-anagrams/
// Difficulty: Medium

// Solution 1
// Time Complexity: O(n * k log k)
function groupAnagrams(strs: string[]): string[][] {
    let result:string[][]=new Array();
    let mp = new Map<string,string[]>();
    for(let i=0;i<strs.length;i++){
        let wordSorted = strs[i]!.split('').sort().join('');
        let newArray:string[]=new Array();
        if(mp.has(wordSorted))
            newArray=mp.get(wordSorted)!;
        newArray.push(strs[i]!);
        mp.set(wordSorted,newArray);
    }
    for(const [key,value] of mp)
        result.push(value);
    return result;
};

// Solution 2
// Time Complexity: O(n^2 * k)
function groupAnagrams2(strs: string[]): string[][] {
    let group: string[][] = new Array();
    for (let i = 0; i < strs.length; i++) {
        let cur: string[] = [];
        for (let j = i + 1; j < strs.length; j++) {
            if (isAnagram(strs[i]!, strs[j]!)) {
                cur.push(strs[j]!);
                strs.splice(j, 1);
                j--;
            }
        }
        if (cur.length > 0) {
            cur.push(strs[i]!);
            strs.splice(i, 1);
            group.push(cur);
            i--;
        }
    }
    strs.forEach(element => group.push(new Array(element)));
    return group;
}

function isAnagram(s: string, t: string): boolean {
    if (s.length !== t.length)
        return false;
    let freq: number[] = new Array(26).fill(0); // make array count letters
    // count s letter
    for (let i = 0; i < s.length; i++) {
        // first get ascii code for a and current letter of s and t
        const aCode = "a".codePointAt(0)!;
        const sCurCode = s[i]!.codePointAt(0)!;
        const tCurCode = t[i]!.codePointAt(0)!;
        freq[sCurCode - aCode]!++;
        freq[tCurCode - aCode]!--;
    }
    // if there is letter remain after subtract count of a from b then it isn't valid
    for (let i = 0; i < freq.length; i++)
        if (freq[i])
            return false;
    return true;
}
