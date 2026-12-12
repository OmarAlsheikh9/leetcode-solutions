// Link: https://leetcode.com/problems/reorder-list/
// Difficulty: Medium

// Solution 1
// Time Complexity: O(n)
/**
 Do not return anything, modify head in-place instead.
 */
function reorderList(head: ListNode | null): void {
    let startFirstList=head,endFirstList=getMiddle(head),startSecondList=endFirstList.next;
    endFirstList.next=null;
    startSecondList=reverseList(startSecondList);
    // merge two list alternativly
    head=mergeTwoList(startFirstList,startSecondList);
};

function getMiddle(head:ListNode|null):ListNode|null{
    let slow=head,fast=head;
    while(fast&&fast.next){
        fast=fast.next.next;
        slow=slow.next;
    }
    return slow;
}

function reverseList(head:ListNode|null):ListNode|null{
    let newHead=null,cur=head,next;
    while(cur){
        next=cur.next;
        cur.next=newHead;
        newHead=cur;
        cur=next;
    }
    return newHead;
}

function mergeTwoList(list1:ListNode|null,list2:ListNode|null):ListNode|null{
    let cur=list1,next1:ListNode|null=null,next2:ListNode|null=null;
    while(list2){
        next1=cur.next,next2=list2.next;

        cur.next=list2;
        list2.next=next1;

        cur=next1,list2=next2;
    }
    return list1;
}
