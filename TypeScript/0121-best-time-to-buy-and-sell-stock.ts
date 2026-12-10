// Link: https://leetcode.com/problems/best-time-to-buy-and-sell-stock/
// Difficulty: Easy

// Solution 1
// Time Complexity: O(n)
function maxProfit(prices: number[]): number {
    let maxProfit = 0,minPrice=100000;
    for(let i=0;i<prices.length-1;i++){
        if(prices[i]<minPrice)
            minPrice=prices[i];
        maxProfit=Math.max(maxProfit,prices[i+1]-minPrice);
    }
    return maxProfit;
};
