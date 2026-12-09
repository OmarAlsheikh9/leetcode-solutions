// Link: https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/
// Difficulty: Medium

// Solution 1
// Time Complexity: O(n)
function zigzagLevelOrder(root: TreeNode | null): number[][] {
    if(!root) return [];
    let result: number[][] = [], queue: TreeNode[] = [root], willReverse = false;
    while (queue.length !== 0) {
        let size = queue.length, cur: number[] = [];
        while(size--){
            let node = queue.shift()!;
            cur.push(node.val);
            if(node.left) queue.push(node.left);
            if(node.right) queue.push(node.right);
        }
        if(willReverse) cur.reverse();
        willReverse=!willReverse;
        result.push(cur);
    }
    return result;
};
