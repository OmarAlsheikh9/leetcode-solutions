// Link: https://leetcode.com/problems/kth-smallest-element-in-a-bst/
// Difficulty: Medium

// Solution 1
// Time Complexity: O(n)
function kthSmallest(root: TreeNode | null, k: number): number {
    function inorder(root:TreeNode|null):TreeNode|null{
        if(!root) return null;//basecase

        let left = inorder(root.left);
        if(left) return left;

        k--;
        if(k===0) return root;

        return inorder(root.right);
    }
    let result = inorder(root);
    return result!.val;
};
