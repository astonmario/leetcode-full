// 96. 不同的二叉搜索树 — reference solution
var numTrees = function (n) {
  const dp = new Array(n + 1).fill(0);
  dp[0] = 1;                       // 空树算 1 种，这是递推的基础
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= i; j++) {
      dp[i] += dp[j - 1] * dp[i - j];
    }
  }
  return dp[n];
}
