# 139. 单词拆分

给你一个字符串 `s` 和一个字符串列表 `wordDict` 作为字典。请你判断是否可以利用字典中出现的单词拼接出 `s`。
注意：不要求字典中出现的单词全部都使用，并且字典中的单词可以重复使用。
示例
输入：s = "leetcode"，wordDict = ["leet","code"]
输出：true
解释：返回 true，因为 "leetcode" 可以由 "leet" 和 "code" 拼接成
输入：s = "catsandog"，wordDict = ["cats","dog","sand","and","cat"]
输出：false

---

在 `solution.js` 中补全函数后运行：

```bash
node verify.js d139
```

---

## 思路讲解

这题是字符串上的完全背包：`s` 是容量，`wordDict` 里的单词是物品（可重复使用），问「能不能恰好拼成」。
定义 `dp[j]` = 「`s` 的前 j 个字符能否由字典拼出」，`dp[0] = true`（空串可拼）。递推是枚举「最后一个单词」：

```
for (let j = 1; j <= n; j++)
  for (let i = 0; i < j; i++) {
    const word = s.slice(i, j);
    if (dp[i] && wordDict.has(word)) { dp[j] = true; break; }
  }
```

读法：如果「前 i 个字符可拼」且「`s[i..j)` 这个单词在字典里」，那么「前 j 个字符可拼」。
循环顺序的含义：外层容量（j）、内层枚举切分点（i），这是排列语义——因为单词的拼接顺序是有意义的（必须与 s 的顺序一致）。所以这里不能用 518 的「物品在外」写法。
剪枝：内层枚举 `i` 时，如果 `j - i` 超过字典里最长单词的长度，`slice` 出来的串一定不在字典里，可以直接跳过。这一步能把 O(n²) 的枚举压到 O(n × maxLen)。
另一种思路：`dp[i]` 表示「前 i 个字符可拼」，外层枚举单词而不是切分点——`if (dp[i] && s.startsWith(word, i)) dp[i + word.length] = true`。这种写法把「查字典」变成「前缀匹配」，配合 `Set` 也很好写，且天然是「物品在外」。
易错：
- `dp` 长度 `n+1`，`dp[0] = true`；
- `slice(i, j)` 是左闭右开，别写成 `slice(i, j-1)`；
- 用 `Set` 存字典，`Array.includes` 是 O(k)，会拖慢到 O(n²k)。

```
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
};
```

复杂度：O(n² × 切片代价) / O(n)。易错：把 `dp[i]` 的判断漏掉，就变成「整串等于某个单词」。优化：可以先按单词最大长度截断内层循环。

### 7.4 打家劫舍
