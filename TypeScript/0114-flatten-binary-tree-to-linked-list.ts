// Link: https://leetcode.com/problems/flatten-binary-tree-to-linked-list/
// Difficulty: Medium

// Solution 1
// Time Complexity: O(n)
/**
 Do not return anything, modify root in-place instead.
 */
function flatten(root: TreeNode | null): void {
    let cur=root;
    while(cur){
        if(cur.left){
            let rightMost=cur.left;
            while(rightMost.right) rightMost=rightMost.right;
            rightMost.right=cur.right;
            cur.right=cur.left;
            cur.left=null;
        }
        cur=cur.right;
    }
};
