# 216. 组合总和 III

找出所有相加之和为 `n` 的 `k` 个数的组合，且满足下列条件：
- 只使用数字 `1` 到 `9`；
- 每个数字最多使用一次。
返回所有可能的有效组合的列表，组合不能包含相同的数字，可以按任意顺序返回。
示例
输入：k = 3, n = 7
输出：[[1,2,4]]
解释：1 + 2 + 4 = 7，没有其他组合
输入：k = 3, n = 9
输出：[[1,2,6],[1,3,5],[2,3,4]]

---

在 `solution.js` 中补全函数后运行：

```bash
node verify.js b216
```

---

## 思路讲解

在 77 的基础上加两个约束：只从 1..9 里选、和必须等于 n。所以递归要多带一个参数 `sum`（或直接在 `n` 上递减），终止条件也从「选够 k 个」变成「选够 k 个且和为 n」。
递归结构：

```
if (path.length === k) {
  if (sum === n) res.push([...path]);
  return;
}
for (let i = start; i <= 9; i++) { ... }
```

两层剪枝机会，都要写：
1. 个数剪枝：和 77 一样，`i <= 9 - (k - path.length) + 1`，剩下不够数就不必继续；
1. 和剪枝：如果 `sum + i > n`，由于后面的数只会更大，直接 `break`（不是 `continue`，因为序列递增，后面全都超）。
第二层剪枝很容易被忽略，但它是「有序 + 递增」带来的天然优势：一旦越界，后面都不可能再回来。这正是「排序 / 有序数组 + 回溯」能剪枝的典型场景。
易错：`sum` 既可以当参数传（`sum + i`），也可以把 `n` 递减（`n - i`）。前者更适合「还需要回溯」的场景，后者代码更短但要注意别在循环里改同一个变量。另外本题不能用重复数字，所以递归时 `start = i + 1`，不是 `i`。

```
var combinationSum3 = function (k, n) {
  const res = [], path = [];
  const dfs = (start, sum) => {
    if (sum > n) return;                          // 剪枝 1
    if (path.length === k) {
      if (sum === n) res.push([...path]);
      return;
    }
    for (let i = start; i <= 9 - (k - path.length) + 1; i++) {   // 剪枝 2
      path.push(i);
      dfs(i + 1, sum + i);
      path.pop();
    }
  };
  dfs(1, 0);
  return res;
};
```

复杂度：`O(C(9,k) × k)` / O(k)。
