// Link: https://leetcode.com/problems/binary-tree-level-order-traversal/
// Difficulty: Medium

// Solution 1
// Time Complexity: O(n)
function levelOrder(root: TreeNode | null): number[][] {
    if(!root) return [];
    let result:number[][] = [];
    let queue:TreeNode[] = new Array();
    queue.push(root);
    while(queue.length!==0){
        let cur:number[]=[],size=queue.length;
        while(size--){
            let node = queue.shift();
            cur.push(node.val);
            if(node.left) queue.push(node.left);
            if(node.right) queue.push(node.right);
        }
        result.push(cur);
    }
    return result;
};
