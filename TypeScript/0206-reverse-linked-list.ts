// Link: https://leetcode.com/problems/reverse-linked-list/
// Difficulty: Easy

// Solution 1
// Time Complexity: O(n)
function reverseList(head: ListNode | null): ListNode | null {
    let newHead:ListNode|null=null;
    let next:ListNode|null=null;
    let cur=head;
    while(cur!==null){
        next=cur.next;
        cur.next=newHead;
        newHead=cur;
        cur=next;
    }
    return newHead;
};
