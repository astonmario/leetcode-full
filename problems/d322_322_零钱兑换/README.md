# 322. 零钱兑换

给你一个整数数组 `coins`，表示不同面额的硬币；以及一个整数 `amount`，表示总金额。
计算并返回可以凑成总金额所需的最少的硬币个数。如果没有任何一种硬币组合能组成总金额，返回 `-1`。
你可以认为每种硬币的数量是无限的。
示例
输入：coins = [1,2,5]，amount = 11
输出：3
解释：11 = 5 + 5 + 1
输入：coins = [2]，amount = 3
输出：-1

---

在 `solution.js` 中补全函数后运行：

```bash
node verify.js d322
```

---

## 思路讲解

完全背包求最小值。和求方案数的题有两个关键区别：
1. 递推用 `min`，不是累加：`dp[j] = Math.min(dp[j], dp[j-coin] + 1)`；
1. 初始化必须是 `Infinity`，**除了 **`dp[0] = 0`。
初始化是本题最容易错的地方。`dp` 全填 `Infinity` 表示「一开始所有金额都凑不出来」，只有金额 0 是「凑出 0 枚」。如果填 0，`min` 永远返回 0；填 `-1` 又会让 `+1` 变成 0，全都得 0 枚。

```
const dp = new Array(amount + 1).fill(Infinity);
dp[0] = 0;
for (const coin of coins)
  for (let j = coin; j <= amount; j++)
    dp[j] = Math.min(dp[j], dp[j - coin] + 1);
return dp[amount] === Infinity ? -1 : dp[amount];
```

组合还是排列？ 本题求「个数」而不是「方案数」，所以循环顺序无所谓——先物品还是先容量，得到的最小个数都一样。这是「计数型」和「最值型」的一个区别：最值型不关心顺序，计数型必须关心。
`dp[j - coin] + 1`** 的 +1** 表示「用了当前这枚硬币」，别漏。
易错：返回时要判 `Infinity` → `-1`，直接返回 `Infinity` 会输出 `null`（JSON 序列化时）；`amount = 0` 返回 0，正确。
延伸：279 是完全平方数的版本，递推一样，只是「硬币」换成了 `1, 4, 9, 16...`。

```
var coinChange = function (coins, amount) {
  const dp = new Array(amount + 1).fill(Infinity);
  dp[0] = 0;
  for (const coin of coins) {
    for (let j = coin; j <= amount; j++) {      // 完全背包（组合/排列都一样，因为求最值）
      dp[j] = Math.min(dp[j], dp[j - coin] + 1);
    }
  }
  return dp[amount] === Infinity ? -1 : dp[amount];
};
```

复杂度：O(amount × n) / O(amount)。要点：求最值时组合/排列顺序不影响结果，所以外层循环写物品或容量都可以；但求方案数时顺序决定含义。`Infinity` 作为「不可达」标记，比 `amount+1` 更易读。
