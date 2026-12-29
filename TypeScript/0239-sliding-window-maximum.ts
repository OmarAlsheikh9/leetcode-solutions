// Link: https://leetcode.com/problems/sliding-window-maximum/
// Difficulty: Hard

// Solution 1
// Time Complexity: O(n * k)
function maxSlidingWindow(nums: number[], k: number): number[] {
    const Sliding_Window_Max: number[] = [];
    const window: number[] = [];

    const lowerBound = (target: number): number => {
        let left = 0, right = window.length;
        while (left < right) {
            const mid = (left + right) >> 1;
            if (window[mid] < target) left = mid + 1;
            else right = mid;
        }
        return left;
    };

    const insert = (val: number): void => {
        window.splice(lowerBound(val), 0, val);
    };

    const erase = (val: number): void => {
        const idx = lowerBound(val);
        if (idx < window.length && window[idx] === val) {
            window.splice(idx, 1);
        }
    };

    for (let i = 0; i < k; i++)
        insert(nums[i]);
    Sliding_Window_Max.push(window[window.length - 1]);

    for (let i = 1; i <= nums.length - k; i++) {
        const newNum = nums[i + k - 1], deletedNum = nums[i - 1];
        erase(deletedNum);
        insert(newNum);
        Sliding_Window_Max.push(window[window.length - 1]);
    }
    return Sliding_Window_Max;
}
