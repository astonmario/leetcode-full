# 1049. 最后一块石头的重量 II

有一堆石头，用整数数组 `stones` 表示。其中 `stones[i]` 表示第 `i` 块石头的重量。
每一回合，从中选出任意两块石头，然后将它们一起粉碎。假设石头的重量分别为 `x` 和 `y`，且 `x <= y`，那么粉碎的可能结果如下：
- 如果 `x == y`，那么两块石头都会被完全粉碎；
- 如果 `x != y`，那么重量为 `x` 的石头将会完全粉碎，而重量为 `y` 的石头新重量为 `y - x`。
最后，最多只会剩下一块石头。返回此石头最小的可能重量。如果没有石头剩下，就返回 `0`。
示例
输入：stones = [2,7,4,1,8,1]
输出：1
解释：组合 2 和 4 得到 2，7 和 8 得到 1，2 和 1 得到 1，所以最小的可能重量是 1
输入：stones = [31,26,33,21,40]
输出：5

---

在 `solution.js` 中补全函数后运行：

```bash
node verify.js d1049
```

---

## 思路讲解

先想清楚「粉碎」的本质：每次粉碎相当于把两块石头的重量相减，而粉碎的顺序不影响最终结果——把所有石头分成两组，最终剩下的就是「两组的差」。所以问题变成：把石头分成两堆，使它们的和尽量接近。
这又是一个 01 背包：容量取 `sum/2`，每块石头的重量 = 价值 = 它自己，问「容量为 sum/2 时最多能装多少」。装出来的这堆是较小的那堆，答案是 `sum - 2 × dp[sum/2]`。

```
const target = Math.floor(sum / 2);
for (const s of stones)
  for (let j = target; j >= s; j--)
    dp[j] = Math.max(dp[j], dp[j - s] + s);
return sum - 2 * dp[target];
```

和 416 的关系：416 问「能不能恰好凑出 sum/2」，本题问「尽量凑近 sum/2」，代码只差最后一行——一个返回 `dp[target] === target`，一个返回 `sum - 2*dp[target]`。两题一起刷，把「求最大值」和「求可行性」两种背包问法区分开。
**为什么 `target` 向下取整**：容量不能超过一半（否则另一堆就比它小了），取 `floor` 保证 `dp[target]` 一定是较小那堆。
易错：`dp[target]` 可能小于 target（凑不满），所以答案不是 `sum - 2*target`，必须用实际的 `dp[target]`；倒序遍历同样不能忘。

```
var lastStoneWeightII = function (stones) {
  const sum = stones.reduce((s, v) => s + v, 0);
  const target = sum >> 1;                     // 向下取整
  const dp = new Array(target + 1).fill(0);
  for (const w of stones) {
    for (let j = target; j >= w; j--) {
      dp[j] = Math.max(dp[j], dp[j - w] + w);
    }
  }
  return sum - 2 * dp[target];
};
```

复杂度：O(n × target) / O(target)。要点：与 416 几乎同构，差别只在「判断能否恰好装满」vs「求最大不超过 target 的和」。
