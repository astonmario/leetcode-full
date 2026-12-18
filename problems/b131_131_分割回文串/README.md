# 131. 分割回文串

给你一个字符串 `s`，请你将 `s` 分割成一些子串，使每个子串都是回文串。返回 `s` 所有可能的分割方案。
示例
输入：s = "aab"
输出：[["a","a","b"],["aa","b"]]
输入：s = "a"
输出：[["a"]]
图 5-1｜131 的切割树：一条边代表切一刀，切出来的段不是回文就剪掉。
flowchart TD
  r["aab"] --> p1["切 a：剩 ab"]
  r --> p2["切 aa：剩 b"]
  r --> p3["切 aab：不是回文，剪掉"]
  p1 --> p11["切 a：剩 b → a|a|b"]
  p1 --> p12["切 ab：不是回文，剪掉"]
  p2 --> p21["切 b：剩空 → aa|b"]
  p11 --> p13["切 b：剩空 → a|a|b 收集"]
  p21 --> p22["收集 aa|b"]

---

在 `solution.js` 中补全函数后运行：

```bash
node verify.js b131
```

---

## 思路讲解

切割问题和组合问题长得不一样，但在回溯的框架里是同一棵树：组合是「每次选一个数往后走」，切割是「每次切一段往前推」。区别只在于「本层可选范围的边界从哪来」。
把 `startIndex` 当成当前切割线：
- 本层枚举「这一刀切在哪」，即 `[startIndex, i]` 这一段；
- 如果这一段是回文，才继续递归 `i + 1`；
- 走到 `startIndex === s.length`，说明整串切完了，收集结果。

```
for (let i = start; i < s.length; i++) {
  if (!isPalindrome(s, start, i)) continue;  // 这一段不合格，换下一刀
  path.push(s.slice(start, i + 1));
  back(i + 1);
  path.pop();
}
```

`continue` 而不是 `break` 是必须的：`[start, i]` 不是回文，不代表更长的段也不是回文（比如 `"ab"` 不是，`"aba"` 是），所以只能跳过这一段、继续试下一刀。这一点和「递增数组求和超界就 break」刚好相反，别混。
`isPalindrome`** 的写法**：可以用双指针每次 O(n) 判断（总复杂度 O(n × 2^n)），也可以预处理一张 `dp[i][j]` 表表示 `s[i..j]` 是否回文（O(n²) 预处理，判断 O(1)）。面试先写双指针版，被追问再优化。
易错：终止条件判断的是 `start === s.length`（切完了），不要用 `path.length`；另外 `slice(start, i + 1)` 的右边界要 `+1`，JS 的 `slice` 是左闭右开。

```
var partition = function (s) {
  const res = [], path = [];
  const isPal = (l, r) => {
    while (l < r) {
      if (s[l] !== s[r]) return false;
      l++; r--;
    }
    return true;
  };
  const dfs = (start) => {
    if (start === s.length) { res.push([...path]); return; }
    for (let i = start; i < s.length; i++) {
      if (!isPal(start, i)) continue;              // 剪枝：当前段不是回文
      path.push(s.slice(start, i + 1));
      dfs(i + 1);
      path.pop();
    }
  };
  dfs(0);
  return res;
};
```

复杂度：`O(n × 2^n)` / O(n)。优化：可以预处理 `dp[i][j]` 表示 `s[i..j]` 是否回文，把判断降到 O(1)。
