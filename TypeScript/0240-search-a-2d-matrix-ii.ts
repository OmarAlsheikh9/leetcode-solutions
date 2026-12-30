// Link: https://leetcode.com/problems/search-a-2d-matrix-ii/
// Difficulty: Medium

// Solution 1
// Time Complexity: O(n log m)
function searchMatrix(matrix: number[][], target: number): boolean {
    const n = matrix.length, m = matrix[0].length;
    for (let i = 0; i < n; i++) {
        if (target >= matrix[i][0] && target <= matrix[i][m - 1]) {
            if (isTargetExist(matrix[i], target)) return true;
        }
    }
    return false;
};

function isTargetExist(arr: number[], target: number): boolean {
    let start = 0, end = arr.length - 1, mid;
    while (start <= end) {
        mid = Math.floor((start + end) / 2);
        if (arr[mid] === target) return true;
        else if (arr[mid] > target) end = mid - 1;
        else start = mid + 1;
    }
    return false;
}

// Solution 2
// Time Complexity: O(m + n)
function searchMatrix2(matrix: number[][], target: number): boolean {
    // choice the best cell to move which is last element in first row
    // because every time i have element in left of it which is smaller than it and
    // in bottom which is bigger than cur element 
    const rows = matrix.length, cols = matrix[0].length;
    let r = 0, c = cols - 1;
    while (r < rows && c >= 0) {
        let cur = matrix[r][c];
        if (cur === target) return true;
        else if (cur < target) r++;
        else c--;
    }
    return false;
};
