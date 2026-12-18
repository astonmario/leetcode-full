# 39. 组合总和

给你一个无重复元素的整数数组 `candidates` 和一个目标整数 `target`，找出 `candidates` 中可以使数字和为目标数 `target` 的所有不同组合，并以列表形式返回。你可以按任意顺序返回这些组合。
`candidates` 中的同一个数字可以被无限制重复选取。如果至少一个数字的被选数量不同，则两种组合不同。
示例
输入：candidates = [2,3,6,7]，target = 7
输出：[[2,2,3],[7]]

---

在 `solution.js` 中补全函数后运行：

```bash
node verify.js b39
```

---

## 思路讲解

和 77 的结构一样，只有一处关键差别：同一个数可以重复选，所以递归时 `start` 传的是 `i` 而不是 `i + 1`。

```
for (let i = start; i < candidates.length; i++) {
  if (sum + candidates[i] > target) break;   // 剪枝（需要先排序）
  path.push(candidates[i]);
  back(i, sum + candidates[i]);              // 注意是 i
  path.pop();
}
```

`back(i, ...)` 意味着「下一层还能从当前这个数开始选」，于是 `[2,2,3]` 这种组合能出现；如果写成 `back(i + 1, ...)`，就变成每个数只能用一次（那正是 40 题）。
剪枝前必须排序：`if (sum + candidate > target) break` 依赖「数组升序」，无序数组里后面的元素可能更小，`break` 会漏解。排序顺便让结果按字典序输出，符合大多数人的预期。
为什么不会重复：`start = i` 保证了「选出的序列非递减」——先选 2 再选 3 可以，先选 3 再选 2 不可能发生，所以 `[2,2,3]` 只会出现一次。
易错：`path.push` 之后 `sum` 要么当参数传、要么在同一层手动加减，不能两个都做（会重复累加）；另外这题不需要「树层去重」，因为数组本身无重复元素，加上去重逻辑反而会漏掉 `[2,2,3]` 这种合法答案（那是 40 题专属逻辑）。

```
var combinationSum = function (candidates, target) {
  const nums = [...candidates].sort((a, b) => a - b);   // 排序才能 break 剪枝
  const res = [], path = [];
  const dfs = (start, sum) => {
    if (sum === target) { res.push([...path]); return; }
    for (let i = start; i < nums.length; i++) {
      if (sum + nums[i] > target) break;                // 剪枝
      path.push(nums[i]);
      dfs(i, sum + nums[i]);                            // i：可重复选
      path.pop();
    }
  };
  dfs(0, 0);
  return res;
};
```

复杂度：与 target 相关的指数级 / O(target/min)。易错：`dfs(i+1, ...)` 就变成了「每个数只能用一次」（40 题）。
