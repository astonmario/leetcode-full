// 139. 单词拆分 — reference solution
var wordBreak = function (s, wordDict) {
  const set = new Set(wordDict);
  const n = s.length;
  const dp = new Array(n + 1).fill(false);
  dp[0] = true;
  for (let j = 1; j <= n; j++) {                 // 容量在外层
    for (let i = 0; i < j; i++) {
      if (dp[i] && set.has(s.slice(i, j))) {     // 前缀可拆 + 后缀是单词
        dp[j] = true;
        break;
      }
    }
  }
  return dp[n];
}
