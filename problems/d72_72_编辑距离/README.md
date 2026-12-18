# 72. 编辑距离

给你两个单词 `word1` 和 `word2`，请返回将 `word1` 转换成 `word2` 所使用的最少操作数。
你可以对一个单词进行如下三种操作：
- 插入一个字符；
- 删除一个字符；
- 替换一个字符。
示例
输入：word1 = "horse"，word2 = "ros"
输出：3
解释：horse → rorse（替换 h 为 r）→ rose（删除 r）→ ros（删除 e）
输入：word1 = "intention"，word2 = "execution"
输出：5
图 7-5｜编辑距离的三方向依赖：左（插入）、上（删除）、左上（替换/相同）。
flowchart TD
  a["dp[i-1][j] + 1：删掉 s[i]"] --> cur["dp[i][j] 取三者最小"]
  b["dp[i][j-1] + 1：插入 t[j]"] --> cur
  c["dp[i-1][j-1] + 代价：相同则 0，不同则替换 +1"] --> cur
  cur --> n["一维压缩：从左到右算 j，必须用临时变量保存左上角旧值"]

---

在 `solution.js` 中补全函数后运行：

```bash
node verify.js d72
```

---

## 思路讲解

编辑距离是双串 DP 的「集大成」题，`dp[i][j]` 表示「`word1` 前 i 个字符转成 `word2` 前 j 个字符的最小操作数」。
- 字符相同：不用操作，`dp[i][j] = dp[i-1][j-1]`；
- 字符不同：三种操作取最小 + 1：
- 删除：`dp[i-1][j] + 1`（删掉 `word1` 的当前字符）；
- 插入：`dp[i][j-1] + 1`（在 `word1` 末尾插入 `word2` 的当前字符）；
- 替换：`dp[i-1][j-1] + 1`（把当前字符改成目标字符）。

```
dp[i][j] = Math.min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]) + 1;
```

怎么记住三个方向：把二维表想成网格，向左 = 删除（`word1` 少一个字符）、向上 = 插入（`word2` 少一个字符要对上）、左上 = 替换。这三个方向是所有编辑类 DP 的通用解释，记住图形比记公式可靠。
初始化：`dp[i][0] = i`（`word1` 前 i 个字符全删掉）、`dp[0][j] = j`（插入 j 个字符）。这两行是「只能增删」的边界情况。
易错：
- 相同字符时不要也去取 min（那会变成「相同也要操作一次」）；
- 三种操作的 +1 只加一次，别写成 `dp[i-1][j] + 1` 和 `dp[i-1][j-1] + 2` 混着算；
- 面试追问「如果操作有不同代价」，把三个 `+1` 换成 `+cost_del / +cost_ins / +cost_sub` 即可，结构不变。
复杂度：O(m × n) 时间，O(n) 空间（滚动数组，注意要保存左上角旧值）。

```
var minDistance = function (word1, word2) {
  const m = word1.length, n = word2.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (word1[i - 1] === word2[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1];
      } else {
        dp[i][j] = 1 + Math.min(
          dp[i - 1][j - 1],   // 替换
          dp[i - 1][j],       // 删除 word1 的字符
          dp[i][j - 1]        // 插入
        );
      }
    }
  }
  return dp[m][n];
};
```

复杂度：O(mn) / O(mn)。易错：三种操作的对应关系极易记反——`dp[i-1][j-1]`** 是替换，`dp[i-1][j]` 是删，`dp[i][j-1]` 是增**。面试时可以这样解释：`i` 减少意味着 word1 少了个字符（删），`j` 减少意味着 word2 少了个字符（相当于插入）。
