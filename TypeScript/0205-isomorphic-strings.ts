// Link: https://leetcode.com/problems/isomorphic-strings/
// Difficulty: Easy

// Solution 1
// Time Complexity: O(n)
function isIsomorphic(s: string, t: string): boolean {
    let mp = new Map<string,string>(),set = new Set<string>();
    for(let i=0;i<s.length;i++){
        if(mp.has(s[i])){
            if(mp.get(s[i])!==t[i]) return false;
        }
        else{
            if(set.has(t[i])) return false;
            set.add(t[i]);
            mp.set(s[i],t[i]);
        }
    }
    return true;
};
// s = "ab"
// t = "aa"
// false
