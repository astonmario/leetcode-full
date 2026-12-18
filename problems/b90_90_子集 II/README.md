# 90. 子集 II

给你一个整数数组 `nums`，其中可能包含重复元素，请你返回该数组所有可能的子集（幂集）。
解集不能包含重复的子集。返回的解集中，子集可以按任意顺序排列。
示例
输入：nums = [1,2,2]
输出：[[],[1],[1,2],[1,2,2],[2],[2,2]]

---

在 `solution.js` 中补全函数后运行：

```bash
node verify.js b90
```

---

## 思路讲解

比 78 多了「数组可能有重复元素」，于是多了一步树层去重，逻辑和 40（组合总和 II）完全一致：

```
nums.sort((a, b) => a - b);                       // 先排序，让相同值相邻
...
for (let i = start; i < nums.length; i++) {
  if (i > start && nums[i] === nums[i - 1]) continue;   // 同一层跳过重复
  path.push(nums[i]);
  back(i + 1);
  path.pop();
}
```

为什么是「树层」而不是「树枝」？因为 `[2,2]` 是合法的（数组里真的有两个 2），它出现在同一条路径上；而 `[2]`（用第一个 2）和 `[2]`（用第二个 2）是同一层的两个分支产出的重复答案，必须砍掉一个。`i > start` 判断的就是「不是本层第一个」，从而只保留第一次出现的那个。
易错：`sort` 必须写比较函数。JS 的默认 `sort()` 会把元素当字符串比较，`[1, 2, 10]` 会排成 `[1, 10, 2]`，去重逻辑随即失效——这是 JS 特有的坑，C++ 题解里看不到。
复杂度：O(n × 2^n) 时间，排序占 O(n log n)。
对照记忆：78 无重复 → 不用去重；90 有重复 → 树层去重；491 有重复且不能排序 → 只能用 `Set` 记录本层用过的值。三题的差别全在「用什么手段判断本层重复」。

```
var subsetsWithDup = function (nums) {
  const arr = [...nums].sort((a, b) => a - b);
  const res = [], path = [];
  const dfs = (start) => {
    res.push([...path]);
    for (let i = start; i < arr.length; i++) {
      if (i > start && arr[i] === arr[i - 1]) continue;   // 同层去重
      path.push(arr[i]);
      dfs(i + 1);
      path.pop();
    }
  };
  dfs(0);
  return res;
};
```

复杂度：`O(n × 2^n)` / O(n)。
