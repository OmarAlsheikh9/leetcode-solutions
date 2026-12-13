// Link: https://leetcode.com/problems/reverse-words-in-a-string/
// Difficulty: Medium

// Solution 1
// Time Complexity: O(n)
function reverseWords(s: string): string {
    let words = s.split(" ");
    let result="";
    for(let end=words.length-1;end>=0;end--){
        let word = words[end];
        if(word!==""){
            if(result.length>0) result+=" ";
            result+=word;
        }
    }
    return result;
};
