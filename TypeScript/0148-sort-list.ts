// Link: https://leetcode.com/problems/sort-list/
// Difficulty: Medium

// Solution 1
// Time Complexity: O(n log n)
function sortList(head: ListNode | null): ListNode | null {
    let temp:ListNode=head,arr:number[]=new Array();
    while(temp){
        arr.push(temp.val);
        temp=temp.next;
    }
    arr.sort((a,b)=>a-b);
    let temp2=head;
    for(const val of arr){
        temp2.val=val;
        temp2=temp2.next;
    }
    return head;
};
