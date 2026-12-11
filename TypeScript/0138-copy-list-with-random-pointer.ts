// Link: https://leetcode.com/problems/copy-list-with-random-pointer/
// Difficulty: Medium

// Solution 1
// Time Complexity: O(n)
function copyRandomList(head: _Node | null): _Node | null {
    if(!head) return null;
    let mp = new Map<_Node,_Node>();// original Node , Copied Node
    let cur:_Node|null=head;
    while(cur) mp.set(cur,new _Node(cur.val)),cur=cur.next;
    cur=head;
    while(cur){
        let copy=mp.get(cur);
        // link pointers
        copy.next=cur.next?mp.get(cur.next):null;
        copy.random=cur.random?mp.get(cur.random):null;
        cur=cur.next;
    }
    return mp.get(head);
};
