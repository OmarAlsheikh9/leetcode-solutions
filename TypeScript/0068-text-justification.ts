// Link: https://leetcode.com/problems/text-justification/
// Difficulty: Hard

// Solution 1
// Time Complexity: O(n)
function fullJustify(words: string[], maxWidth: number): string[] {
    let result:string[]=new Array(),curLineWords:string[]=new Array(),curWordsLength=0;
    for(let i=0;i<words.length;i++){
        let word = words[i],minimumCurSpaces = curLineWords.length -1;
        if(curWordsLength+word.length+minimumCurSpaces+1<=maxWidth){
            curWordsLength+=word.length;
            curLineWords.push(word);
        }
        else{
            i--;
            if(curLineWords.length===1)
                result.push(getLastLine(curLineWords,maxWidth));
            else
                result.push(getLine(curLineWords,curWordsLength,maxWidth));
            // reset values
            curWordsLength=0;
            curLineWords.length=0;
        }
    }
    if(curLineWords.length>0)
        result.push(getLastLine(curLineWords,maxWidth));
    return result;
};

function getLine(curLineWords:string[],curWordsLength:number,maxWidth:number):string{
  let line=curLineWords[0],spaces=maxWidth-curWordsLength,i=1,words=curLineWords.length-1;
  while(spaces!==0){
    let curSpace = Math.ceil(spaces/words);
    line+=" ".repeat(curSpace) + curLineWords[i];
    spaces-=curSpace;
    words--;
    i++;
  }
  return line;
}
function getLastLine(curLineWords:string[],maxWidth:number):string{
  let line=curLineWords[0],i=1;
  while(i<curLineWords.length){
    line+=" " + curLineWords[i];
    i++;
  }
  if(line.length<maxWidth)
    line+=" ".repeat(maxWidth-line.length);
  return line;
}
