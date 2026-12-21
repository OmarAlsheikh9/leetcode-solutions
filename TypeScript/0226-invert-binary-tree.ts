// Link: https://leetcode.com/problems/invert-binary-tree/
// Difficulty: Easy

// Solution 1
// Time Complexity: O(n)
function invertTree(root: TreeNode | null): TreeNode | null {
    if(!root) return null;
    let left=root.left,right=root.right;
    root.left=root.right=null;
    root.left=right;
    root.right=left;
    invertTree(root.left);
    invertTree(root.right);
    return root;
};
