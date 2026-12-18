// 63. 不同路径 II — reference solution
var uniquePathsWithObstacles = function (grid) {
  const m = grid.length, n = grid[0].length;
  const dp = new Array(n).fill(0);
  dp[0] = grid[0][0] === 1 ? 0 : 1;
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      if (i === 0 && j === 0) continue;
      if (grid[i][j] === 1) { dp[j] = 0; continue; }        // 障碍：路径数归零
      if (j > 0) dp[j] = dp[j] + dp[j - 1];
      // j === 0 时 dp[j] 保持（只有一种「一直向下」的可能）
    }
  }
  return dp[n - 1];
}
