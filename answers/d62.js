// 62. 不同路径 — reference solution
var uniquePaths = function (m, n) {
  const dp = new Array(n).fill(1);          // 一维滚动：dp[j] 表示当前行的第 j 列
  for (let i = 1; i < m; i++) {
    for (let j = 1; j < n; j++) {
      dp[j] = dp[j] + dp[j - 1];            // 上（旧 dp[j]）+ 左（新 dp[j-1]）
    }
  }
  return dp[n - 1];
}
