// 279. 完全平方数 — reference solution
var numSquares = function (n) {
  const dp = new Array(n + 1).fill(Infinity);
  dp[0] = 0;
  for (let i = 1; i * i <= n; i++) {           // 物品：完全平方数
    const sq = i * i;
    for (let j = sq; j <= n; j++) {            // 正序
      dp[j] = Math.min(dp[j], dp[j - sq] + 1);
    }
  }
  return dp[n];
}
