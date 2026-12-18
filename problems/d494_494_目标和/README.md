# 494. 目标和

给你一个整数数组 `nums` 和一个整数 `target`。向数组中的每个整数前添加 `'+'` 或 `'-'`，然后串联起所有整数，可以构造一个表达式：
例如，`nums = [2, 1]`，可以在 `2` 之前添加 `'+'`，在 `1` 之前添加 `'-'`，然后串联起来得到表达式 `"+2-1"`。
返回可以通过上述方法构造的、运算结果等于 `target` 的不同表达式的数目。
示例
输入：nums = [1,1,1,1,1]，target = 3
输出：5
解释：一共有 5 种方法让最终目标和为 3
输入：nums = [1]，target = 1
输出：1

---

在 `solution.js` 中补全函数后运行：

```bash
node verify.js d494
```

---

## 思路讲解

这题的精华在数学转化，转化完就变成一道标准的「求组合数」背包题。
设加 `+` 的数和为 `left`，加 `-` 的数和为 `right`，则：
- `left + right = sum`
- `left - right = target`
两式相加得 `left = (sum + target) / 2`。于是问题变成：**从 nums 里挑一些数，使它们的和恰好等于 `(sum+target)/2`，有多少种挑法**。
两个前提条件必须先判断，否则会算错或死循环：
1. `sum - target` 是奇数 → 无解（`left` 必须是整数）；
1. `|target| > sum` → 无解。
递推是「求方案数」型，和「求最大价值」型不同：

```
dp[0] = 1;                                  // 凑出 0 有 1 种方案（什么都不选）
for (const n of nums)
  for (let j = target; j >= n; j--)
    dp[j] += dp[j - n];                     // 累加方案数
```

`dp[0] = 1`** 是最关键的一行**。它代表「空集算一种方案」，如果写成 0，整张表全是 0。这是所有「计数型背包」的共同起点，518、377 也都一样。
为什么是倒序：01 背包，每个数只能用一次。正序会变成「同一个数可以用多次」，方案数会爆炸。
易错：`target` 可能是负数（题给 `-1000 ≤ target ≤ 1000`），转化后的 `left` 要用绝对值或先判 `|target| > sum`；另外 `sum + target` 可能为负，取绝对值的时机要对。

```
var findTargetSumWays = function (nums, target) {
  const sum = nums.reduce((s, v) => s + v, 0);
  if (Math.abs(target) > sum || (sum + target) % 2 !== 0) return 0;
  const bag = (sum + target) / 2;
  const dp = new Array(bag + 1).fill(0);
  dp[0] = 1;                               // 凑出 0 有 1 种方案（什么都不选）
  for (const num of nums) {
    for (let j = bag; j >= num; j--) {
      dp[j] += dp[j - num];                // 求方案数：累加而不是取 max
    }
  }
  return dp[bag];
};
```

复杂度：O(n × bag) / O(bag)。易错：① `dp[0]=1`（组合计数题的通则）；② 求方案数用 `+=`，求最值用 `max`；③ 数组里有 0 时，`dp[0]` 仍为 1，但内层循环 `j >= num` 依然成立，结果自然翻倍——这是对的（选/不选 0 是两种方案）。
