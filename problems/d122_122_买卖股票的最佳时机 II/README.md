# 122. 买卖股票的最佳时机 II

给你一个整数数组 `prices`，其中 `prices[i]` 表示某支股票第 `i` 天的价格。
在每一天，你可以决定是否购买和/或出售股票。你在任何时候最多只能持有一股股票，然而你可以在同一天先购买再出售。返回你能获得的最大利润。
示例
输入：prices = [7,1,5,3,6,4]
输出：7
解释：第 2 天买入，第 3 天卖出（利润 4）；第 4 天买入，第 5 天卖出（利润 3）；总利润 7
输入：prices = [1,2,3,4,5]
输出：4

---

在 `solution.js` 中补全函数后运行：

```bash
node verify.js d122
```

---

## 思路讲解

不限交易次数，于是持股状态可以来自「已经赚过钱」：

```
dp[i][0] = Math.max(dp[i-1][0], dp[i-1][1] + prices[i]);   // 不持有
dp[i][1] = Math.max(dp[i-1][1], dp[i-1][0] - prices[i]);   // 持有
```

注意 `dp[i][1]` 的来源是 `dp[i-1][0] - prices[i]`——用「不持有」的现金去买，这就允许「卖了再买」，与 121 的 `-prices[i]` 形成对照。这一处差别就是「一次交易」和「无限次交易」的分水岭。
空间优化：只需要前一天的两个状态，四个变量就能滚动。或者直接写成更简单的形式：

```
let hold = -prices[0], cash = 0;
for (let i = 1; i < n; i++) {
  hold = Math.max(hold, cash - prices[i]);
  cash = Math.max(cash, hold + prices[i]);
}
```

注意这里 `cash` 用的是刚更新过的 `hold`，相当于允许「同一天卖了再买」——题目明确允许同日操作，所以这样写是对的；如果题目禁止同日，就要临时变量保存旧的 `hold`。
贪心视角：也可以「涨了就赚」（见 §6.1.4），代码更短。两版答案一致，说明在「无手续费、无冷冻期、无限次」的约束下，DP 退化成了贪心。
易错：`hold` 初值 `-prices[0]`（第一天买入），`cash` 初值 0；更新顺序错了会引入「同日多次买卖」的错误语义。

```
var maxProfit = function (prices) {
  let hold = -prices[0], free = 0;           // 持有 / 不持有
  for (let i = 1; i < prices.length; i++) {
    const newFree = Math.max(free, hold + prices[i]);      // 卖出
    const newHold = Math.max(hold, free - prices[i]);      // 买入（用昨天不持有的钱）
    hold = newHold; free = newFree;
  }
  return free;
};
```

复杂度：O(n) / O(1)。对比贪心：§6.1.4 的「收集所有正差价」与这里的 DP 完全等价——能用贪心解释清楚的 DP 就是最优解。
