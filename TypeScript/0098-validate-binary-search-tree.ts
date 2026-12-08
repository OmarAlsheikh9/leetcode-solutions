// Link: https://leetcode.com/problems/validate-binary-search-tree/
// Difficulty: Medium

// Solution 1
// Time Complexity: O(n)
function isValidBST(root: TreeNode | null,min:number=-Infinity,max:number=Infinity): boolean {
    if (!root) return true;
    if(root.val<=min||root.val>=max) return false;
    return isValidBST(root.left,min,root.val) && isValidBST(root.right,root.val,max);
};

// Solution 2
// Time Complexity: O(n)
function isValidBST2(root: TreeNode | null): boolean {
    let arr:number[]=[];
    fillArray(root,arr);
    for(let i=1;i<arr.length;i++)
        if(arr[i-1]>=arr[i]) return false;
    return true;
};

function fillArray(root:TreeNode|null,arr:number[]):void{
    if(!root) return;
    fillArray(root.left,arr);
    arr.push(root.val);
    fillArray(root.right,arr);
}
