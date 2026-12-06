// Link: https://leetcode.com/problems/binary-tree-inorder-traversal/
// Difficulty: Easy

// Solution 1
// Time Complexity: O(n)
function inorderTraversal(root: TreeNode | null): number[] {
    let result:number[]=[];
    function addInorder(cur):void{
        if(!cur)
            return;
        if(cur.left)
            addInorder(cur.left);
        result.push(cur.val);
        if(cur.right)
            addInorder(cur.right);
    }
    addInorder(root);
    return result;
};
