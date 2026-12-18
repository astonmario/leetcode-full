# 46. 全排列

给定一个不含重复数字的数组 `nums`，返回其所有可能的全排列。你可以按任意顺序返回答案。
示例
输入：nums = [1,2,3]
输出：[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]
图 5-3｜46 的排列树：没有 `startIndex`，靠 `used` 保证同一元素不被重复使用。
flowchart TD
  r["[]，used 全 false"] --> p1["选 1"]
  r --> p2["选 2"]
  r --> p3["选 3"]
  p1 --> p12["选 2 → [1,2]"]
  p1 --> p13["选 3 → [1,3]"]
  p12 --> p123["选 3 → [1,2,3] 收集，used 回退"]
  p13 --> p132["选 2 → [1,3,2] 收集，used 回退"]
  p2 --> q23["选 3 → [2,3]"]
  q23 --> q231["选 1 → [2,3,1] 收集"]
  p3 --> r3["选 2 → [3,2]，继续"]

---

在 `solution.js` 中补全函数后运行：

```bash
node verify.js b46
```

---

## 思路讲解

排列和组合的分水岭在于：组合关心「选了哪些」，排列关心「按什么顺序」。所以排列不能再用 `startIndex`（那会强制「只能往后选」），而要用一个 `used` 数组标记哪些元素已经在当前路径里，每层都从 0 开始枚举：

```
for (let i = 0; i < nums.length; i++) {
  if (used[i]) continue;        // 已在路径上，跳过
  used[i] = true;
  path.push(nums[i]);
  back();
  path.pop();
  used[i] = false;              // 撤销，和 path.pop 严格对称
}
```

`used[i] = false` 这一句是排列题的关键：它必须和 `path.pop()` 成对出现，一个管「值」，一个管「标记」，两者同时撤销才叫完整回溯。
终止条件是 `path.length === nums.length`——所有数都用上了，得到一个完整排列。
为什么这题不去重：数组元素互不相同，每个位置的选择天然唯一，不存在重复分支。所以这里只需要 `used` 做「是否用过」的判断，不需要 47 那种「树层去重」的额外条件。
复杂度：n! 个排列，每个长度 n，时间 O(n × n!)；递归深度 n，空间 O(n)。
易错：`used` 用 `Array(n).fill(false)` 初始化，不要用 `{}`；`if (used[i]) continue` 不能写成 `break`（那会漏掉后面的元素）。

```
var permute = function (nums) {
  const res = [], path = [];
  const used = new Array(nums.length).fill(false);
  const dfs = () => {
    if (path.length === nums.length) { res.push([...path]); return; }
    for (let i = 0; i < nums.length; i++) {
      if (used[i]) continue;
      used[i] = true;
      path.push(nums[i]);
      dfs();
      path.pop();
      used[i] = false;               // 回溯：与 used[i] = true 对称
    }
  };
  dfs();
  return res;
};
```

复杂度：`O(n × n!)` / O(n)。
