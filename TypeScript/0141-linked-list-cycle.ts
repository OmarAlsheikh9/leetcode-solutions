// Link: https://leetcode.com/problems/linked-list-cycle/
// Difficulty: Easy

// Solution 1
// Time Complexity: O(n)
function hasCycle(head: ListNode | null): boolean {
    let slow=head,fast=head;
    while(fast&&fast.next){
        slow=slow.next;
        fast=fast.next.next;
        if(fast===slow) return true;
    }
    return false;
};
