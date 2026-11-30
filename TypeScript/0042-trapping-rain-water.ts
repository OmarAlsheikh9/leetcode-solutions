// Link: https://leetcode.com/problems/trapping-rain-water/
// Difficulty: Hard

// Solution 1
// Time Complexity: O(n)
function trap(height: number[]): number {
    let left = 0,right=height.length-1,leftMax=height[left],rightMax=height[right],result=0;
    while(left<right){
        leftMax=Math.max(leftMax,height[left]);
        rightMax=Math.max(rightMax,height[right]);
        if(leftMax<rightMax){
            result+=leftMax-height[left];
            left++;
        }
        else{
            result+=rightMax - height[right];
            right--;
        }
    }
    return result;
};
