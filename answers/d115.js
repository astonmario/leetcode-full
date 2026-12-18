// 115. 不同的子序列 — reference solution
var numDistinct = function (s, t) {
  const m = s.length, n = t.length;
  const dp = new Array(n + 1).fill(0);
  dp[0] = 1;
  for (let i = 1; i <= m; i++) {
    for (let j = n; j >= 1; j--) {                 // 倒序，防止本行覆盖
      if (s[i - 1] === t[j - 1]) dp[j] += dp[j - 1];
    }
  }
  return dp[n];
}
