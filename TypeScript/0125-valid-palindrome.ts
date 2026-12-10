// Link: https://leetcode.com/problems/valid-palindrome/
// Difficulty: Easy

// Solution 1
// Time Complexity: O(n)
function isPalindrome(s: string): boolean {
  s = s.toLowerCase();
  let phrase="";
  for(let i=0;i<s.length;i++){
    let curCharCode=s.charCodeAt(i);
    if((curCharCode>='a'.charCodeAt(0)&&curCharCode<='z'.charCodeAt(0)) ||
        (curCharCode>='0'.charCodeAt(0)&&curCharCode<='9'.charCodeAt(0)))
      phrase+=s[i];
  }
  for(let left=0,right=phrase.length-1;left<=right;left++,right--){
    if(phrase[left]!==phrase[right])
      return false;
  }
  return true;
};

// Solution 2
// Time Complexity: O(n)
function isPalindrome2(s: string): boolean {
  const words = s.toLowerCase().split(' ');
  let alphanumericCharacters = 'abcdefghijklmnopqrstuvwxyz0123456789';
  for (let i = 0; i < words.length; i++) {
    let newStr = '';
    for (let j = 0; j < words[i]!.length; j++)
      newStr += alphanumericCharacters.includes(words[i]![j]!) ? words[i]![j]! : '';
    words[i] = newStr;
  }
  const cleaned = words.join('');
  for (let start = 0, end = cleaned.length - 1; start <= end; start++, end--) {
    if (cleaned.at(start) !== cleaned.at(end))
      return false;
  }
  return true;
}
