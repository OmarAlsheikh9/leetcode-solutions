// Link: https://leetcode.com/problems/maximum-depth-of-binary-tree/
// Difficulty: Easy

// Solution 1
// Time Complexity: O(n)
function maxDepth(root: TreeNode | null): number {
    if (!root) return 0;
    let left = maxDepth(root.left), right = maxDepth(root.right);
    return Math.max(left, right) + 1;
};
