// Link: https://leetcode.com/problems/same-tree/
// Difficulty: Easy

// Solution 1
// Time Complexity: O(min(n, m))
function isSameTree(p: TreeNode | null, q: TreeNode | null): boolean {
    if (!p && !q) return true;
    if ((p && !q) || (!p && q) || (p.val !== q.val)) return false;
    if (!isSameTree(p.left, q.left)) return false;
    if (!isSameTree(p.right, q.right)) return false;
    return true;
};
