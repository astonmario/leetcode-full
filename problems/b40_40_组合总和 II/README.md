# 40. 组合总和 II

给定一个候选人编号的集合 `candidates` 和一个目标数 `target`，找出 `candidates` 中所有可以使数字和为 `target` 的组合。
`candidates` 中的每个数字在每个组合中只能使用一次。注意：解集不能包含重复的组合。
示例
输入：candidates = [10,1,2,7,6,1,5]，target = 8
输出：[[1,1,6],[1,2,5],[1,7],[2,6]]

---

在 `solution.js` 中补全函数后运行：

```bash
node verify.js b40
```

---

## 思路讲解

这题是「回溯去重」的第一道硬骨头，因为它同时有两个约束：每个数用一次（`start = i + 1`）和结果不能重复（数组里有重复值，如两个 `1`）。
去重的核心认知：重复来自「同一层选了相同的数」，而不是「同一条路径上选了相同的数」。画成树就一目了然：
- 同一层（`for` 循环里）出现两个相同的数 → 会产生两条完全相同的分支，要砍掉；
- 同一路径上出现相同的数（比如 `[1,1,6]`）→ 这是合法答案，因为它们是数组里两个不同的 1。
所以去重逻辑是「树层去重，树枝不去重」，代码写在一个固定位置：

```
if (i > start && candidates[i] === candidates[i - 1]) continue;
```

条件是 `i > start`（说明不是本层第一个），且当前数和前一个数相同。`continue` 而不是 `break`，因为后面可能还有别的值。
前提是先排序，让相同的数挨在一起，否则 `candidates[i-1]` 根本没意义。排序还顺带让结果有序、让 `sum > target` 的剪枝成立。
进阶写法（`used`** 数组）：另一个等价判断是 `if (i > 0 && nums[i] === nums[i-1] && !used[i-1]) continue;`。它的含义更精确：前一个相同值没被用过**，说明它是在本层被跳过的（树层重复）；如果被用过，说明它在路径上（树枝），合法。两种写法都背下来，47（全排列 II）只能用后者。
易错：`i > start` 写成 `i > 0` 会误伤第一条路径上的重复元素，直接把 `[1,1,6]` 砍掉——这个 bug 很隐蔽，因为示例 1 的输出恰好少了第一项，容易让人以为是别的问题。

```
var combinationSum2 = function (candidates, target) {
  const nums = [...candidates].sort((a, b) => a - b);
  const res = [], path = [];
  const dfs = (start, sum) => {
    if (sum === target) { res.push([...path]); return; }
    for (let i = start; i < nums.length; i++) {
      if (sum + nums[i] > target) break;
      // 同层去重：同一层里值相同且不是第一个 → 跳过
      if (i > start && nums[i] === nums[i - 1]) continue;
      path.push(nums[i]);
      dfs(i + 1, sum + nums[i]);
      path.pop();
    }
  };
  dfs(0, 0);
  return res;
};
```

复杂度：指数级 / O(n)。易错：「树层去重」和「树枝去重」是两个概念——`i > start` 是树层去重（同层相同值跳过），`used[i-1]` 是树枝去重。这题只需要前者。

### 5.2 切割问题
