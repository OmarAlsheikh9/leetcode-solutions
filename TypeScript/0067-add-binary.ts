// Link: https://leetcode.com/problems/add-binary/
// Difficulty: Easy

// Solution 1
// Time Complexity: O(max(m, n))
function addBinary(a: string, b: string): string {
    let res = '', carry = 0, i = a.length - 1, j = b.length - 1;

    while (i >= 0 || j >= 0 || carry) {
        if (i >= 0) carry += Number(a[i--]);
        if (j >= 0) carry += Number(b[j--]);

        res += (carry % 2).toString();
        carry = Math.trunc(carry / 2);
    }

    return res.split('').reverse().join('');
}
