// Link: https://leetcode.com/problems/largest-rectangle-in-histogram/
// Difficulty: Hard

// Solution 1
// Time Complexity: O(n)
function largestRectangleArea(heights: number[]): number {
    let longestArea = 0, stack: number[] = [];
    for (let i = 0; i < heights.length; i++) {
        let curHeight = heights[i]!;
        while (stack.length && heights[stack[stack.length - 1]!]! > curHeight) {
            let item_index = stack.pop()!,
                left = stack.length ? stack[stack.length - 1]! + 1 : 0,
                right = i - 1;
            let area = heights[item_index]! * (right - left + 1);
            longestArea = Math.max(longestArea, area);
        }
        stack.push(i);
    }
    while (stack.length) {
        let item_index = stack.pop()!,
            left = stack.length ? stack[stack.length - 1]! + 1 : 0,
            right = heights.length - 1;
        let area = heights[item_index]! * (right - left + 1);
        longestArea = Math.max(longestArea, area);
    }
    return longestArea;
}
