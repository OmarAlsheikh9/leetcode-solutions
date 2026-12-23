// Link: https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/
// Difficulty: Medium

// Solution 1
// Time Complexity: O(h)
function lowestCommonAncestor(root: TreeNode | null, p: TreeNode | null, q: TreeNode | null): TreeNode | null {
    if (!root) return null;
    if (root.val === p.val || root.val === q.val || 
        (p.val < root.val && q.val > root.val) || (p.val > root.val && q.val < root.val))
        return root;
    if (p.val < root.val && q.val < root.val) return lowestCommonAncestor(root.left, p, q);
    if (p.val > root.val && q.val > root.val) return lowestCommonAncestor(root.right, p, q);
};

// Solution 2
// Time Complexity: O(h)
function lowestCommonAncestor2(root: TreeNode | null, p: TreeNode | null, q: TreeNode | null): TreeNode | null {
    if (!root) return null;
    if (p.val < root.val && q.val < root.val) return lowestCommonAncestor2(root.left, p, q);
    if (p.val > root.val && q.val > root.val) return lowestCommonAncestor2(root.right, p, q);
    return root;
};
