// Link: https://leetcode.com/problems/balanced-binary-tree/
// Difficulty: Easy

// Solution 1
// Time Complexity: O(n)
function isBalanced(root: TreeNode | null): boolean {
    let isBalanced=true;
    function height(node:TreeNode|null):number{
        if(!node) return 0;
        let leftHeight=0,rightHeight=0;
        leftHeight = height(node.left);
        rightHeight = height(node.right);
        if( Math.abs(leftHeight - rightHeight) >1)
            isBalanced=false;
        return 1 + Math.max(leftHeight,rightHeight);
    }
    height(root);
    return isBalanced;
};
