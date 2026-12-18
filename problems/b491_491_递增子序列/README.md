# 491. 递增子序列

给你一个整数数组 `nums`，找出并返回所有该数组中不同的递增子序列，递增子序列中至少有两个元素。你可以按任意顺序返回答案。
数组中可能含有重复元素，如出现两个整数相等，也可以视作递增序列的一种特殊情况。
示例
输入：nums = [4,6,7,7]
输出：[[4,6],[4,6,7],[4,6,7,7],[4,7],[4,7,7],[6,7],[6,7,7],[7,7]]
输入：nums = [4,4,3,2]
输出：[[4,4]]

---

在 `solution.js` 中补全函数后运行：

```bash
node verify.js b491
```

---

## 思路讲解

这题是「去重」的第三个变体，也是最能检验你是否真懂去重的一题：数组不能排序。因为一旦排序，「子序列」的顺序约束就被破坏了（子序列必须保持原数组的相对顺序），所以 40/90 那种「排序 + `nums[i] === nums[i-1]`」的写法直接失效。
替代方案是**在本层用一个 `Set` 记录「这一层已经用过的值」**：

```
const used = new Set();               // 注意：每层新建
for (let i = start; i < nums.length; i++) {
  if (used.has(nums[i])) continue;    // 本层重复值，跳过
  if (path.length && nums[i] < path[path.length - 1]) continue;  // 破坏递增，跳过
  used.add(nums[i]);
  path.push(nums[i]);
  back(i + 1);
  path.pop();
}
```

两个 `continue` 各管一件事，缺一不可：
1. 递增约束：新元素必须 ≥ 路径末尾，否则不是递增序列；
1. 树层去重：`used` 记录本层已枚举过的值。注意 `used` 是在**每次进入 `back` 时新建**的，它随本层结束而销毁，不会影响其他层——这正是「树层」的含义。
收集条件是 `path.length >= 2`，且同样放在递归函数开头（每个节点都可能是一个答案，和子集一样）。
易错：
- `used` 定义在 `back` 外面 → 变成全局去重，答案大量丢失；
- 用 `Set` 而不是对象 `{}`，因为值可能是负数，用对象会踩到 `__proto__` 这类原型链坑；
- 忘记判断 `path.length` 就访问 `path[path.length-1]` → `undefined` 参与比较，结果全变成 `false`。

```
var findSubsequences = function (nums) {
  const res = [], path = [];
  const dfs = (start) => {
    if (path.length >= 2) res.push([...path]);
    const used = new Set();                    // 只作用于本层
    for (let i = start; i < nums.length; i++) {
      if (used.has(nums[i])) continue;         // 本层去重
      if (path.length && nums[i] < path[path.length - 1]) continue;  // 保持递增
      used.add(nums[i]);
      path.push(nums[i]);
      dfs(i + 1);
      path.pop();
    }
  };
  dfs(0);
  return res;
};
```

复杂度：`O(n × 2^n)` / O(n)。易错：把 `used` 声明在 `dfs` 外面（会跨层污染）；排序后再做会改变递增关系。

### 5.4 排列问题
