// Link: https://leetcode.com/problems/binary-tree-right-side-view/
// Difficulty: Medium

// Solution 1
// Time Complexity: O(n)
function rightSideView(root: TreeNode | null): number[] {
    if(!root) return [];
    let queue:TreeNode[]=[root],result:number[]=[];
    while(queue.length!==0){
        let size=queue.length,cur:number[]=[];
        while(size--){
            let node = queue.shift();
            cur.push(node.val);
            if(node.left) queue.push(node.left);
            if(node.right) queue.push(node.right);
        }
        result.push(cur[cur.length-1]);
    }
    return result;
};

// Solution 2
// Time Complexity: O(n)
function rightSideView2(root: TreeNode | null): number[] {
    if(!root) return [];
    let queue:TreeNode[]=[root],result:number[]=[];
    while(queue.length!==0){
        let size=queue.length;
        for(let i=0;i<size;i++){
            let node = queue.shift();
            if(i===size-1) result.push(node.val);
            if(node.left) queue.push(node.left);
            if(node.right) queue.push(node.right);
        }
    }
    return result;
};
