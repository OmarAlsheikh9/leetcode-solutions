// Link: https://leetcode.com/problems/rotate-image/
// Difficulty: Medium

// Solution 1
// Time Complexity: O(n^2)
function rotate(matrix: number[][]): void {
    const n = matrix.length;
    // Transpose make each row column 
    for (let i = 0; i < n; i++) 
        for (let j = i + 1; j < n; j++) 
            [matrix[i][j], matrix[j][i]] = [matrix[j][i], matrix[i][j]];
    
    //reverse each row
    for (let i = 0; i < n; i++)
        matrix[i].reverse();
    return;
};
