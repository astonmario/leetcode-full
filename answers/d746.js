// 746. 使用最小花费爬楼梯 — reference solution
var minCostClimbingStairs = function (cost) {
  const n = cost.length;
  let prev2 = 0, prev1 = 0;                   // dp[0], dp[1]
  for (let i = 2; i <= n; i++) {
    const cur = Math.min(prev1 + cost[i - 1], prev2 + cost[i - 2]);
    prev2 = prev1;
    prev1 = cur;
  }
  return prev1;
}
