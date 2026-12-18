// 343. 整数拆分 — reference solution
var integerBreak = function (n) {
  const dp = new Array(n + 1).fill(0);
  dp[2] = 1;
  for (let i = 3; i <= n; i++) {
    for (let j = 1; j <= i >> 1; j++) {
      // 拆成两段(j, i-j)，或继续拆 i-j
      dp[i] = Math.max(dp[i], j * (i - j), j * dp[i - j]);
    }
  }
  return dp[n];
}
