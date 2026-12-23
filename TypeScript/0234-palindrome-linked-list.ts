// Link: https://leetcode.com/problems/palindrome-linked-list/
// Difficulty: Easy

// Solution 1
// Time Complexity: O(n)
function isPalindrome(head: ListNode | null): boolean {
    const vec: number[] = [];
    while (head) {
        vec.push(head.val);
        head = head.next;
    }
    for (let start = 0, end = vec.length - 1; start < end; start++, end--)
        if (vec[start] !== vec[end])
            return false;
    return true;
}
