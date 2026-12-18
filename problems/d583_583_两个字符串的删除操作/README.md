# 583. 两个字符串的删除操作

给定两个单词 `word1` 和 `word2`，返回使得 `word1` 和 `word2` 相同所需的最小步数。每步可以删除任意一个字符串中的一个字符。
示例
输入：word1 = "sea"，word2 = "eat"
输出：2
解释：第一步将 "sea" 变为 "ea"，第二步将 "eat" 变为 "ea"
输入：word1 = "leetcode"，word2 = "etco"
输出：4

---

在 `solution.js` 中补全函数后运行：

```bash
node verify.js d583
```

---

## 思路讲解

先想清楚目标：两个字符串最后要变成同一个字符串，而这个字符串必然是它们的最长公共子序列——因为只能删字符，不能加不能改，能保留的最长公共部分就是 LCS。
于是答案可以直接用公式算：

```
return m + n - 2 * lcs(word1, word2);
```

`m - lcs` 是 `word1` 要删的字符数，`n - lcs` 是 `word2` 要删的，加起来就是总步数。能推出这个公式，比写二维 DP 更能说明你懂了。
直接 DP 写法（也可以，状态是「使两串相同的最小删除数」）：
- 字符相同：`dp[i][j] = dp[i-1][j-1]`（不用删）；
- 不同：`dp[i][j] = min(dp[i-1][j], dp[i][j-1]) + 1`（删掉其中一个）。
两者结果完全一致，因为第二种写法其实就是在算「除了公共部分之外多出来的字符」。
易错：
- 公式里是 `2 × lcs`，别漏乘 2；
- 空串的情况：`lcs = 0`，答案是 `m + n`，正确；
- 如果用直接 DP，初始化 `dp[i][0] = i`、`dp[0][j] = j`（删光另一串）。
延伸：72（编辑距离）是它的加强版——多了「替换」和「插入」两种操作，转移多一个分支。把 583 写熟，72 只是在它的基础上多一行 `dp[i-1][j-1] + 1`。

```
var minDistance = function (word1, word2) {
  const m = word1.length, n = word2.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      dp[i][j] = word1[i - 1] === word2[j - 1]
        ? dp[i - 1][j - 1] + 1
        : Math.max(dp[i - 1][j], dp[i][j - 1]);
    }
  }
  return m + n - 2 * dp[m][n];
};
```

复杂度：O(mn) / O(mn)。要点：也可以直接按「编辑距离只留删除」写，两者等价。
