// Link: https://leetcode.com/problems/merge-intervals/
// Difficulty: Medium

// Solution 1
// Time Complexity: O(n^2)
function merge(intervals: number[][]): number[][] {
  intervals.sort((a, b) => a[0]! - b[0]!);
  for (let i = 0; i < intervals.length; i++) {
    let curInterval = intervals[i]!, newStart: number, newEnd: number;
    let startCur = curInterval[0]!, endCur = curInterval[1]!;
    for (let j = i + 1; j < intervals.length; j++) {
      let nextInterval = intervals[j]!, startNext = nextInterval[0]!, endNext = nextInterval[1]!;
      if (startNext <= endCur) {
        newStart = startCur;
        newEnd = Math.max(endCur, endNext);
        intervals.splice(j, 1);
        intervals[i] = [newStart, newEnd];
        i--;
        break;
      }
    }
  }
  return intervals;
}
