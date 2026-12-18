# 714. 买卖股票的最佳时机含手续费

给定一个整数数组 `prices`，其中 `prices[i]` 表示第 `i` 天的股票价格；整数 `fee` 代表了交易股票的手续费用。
你可以无限次地完成交易，但是你每笔交易都需要付手续费。如果你已经购买了一个股票，在卖出它之前你就不能再继续购买股票了。返回获得利润的最大值。
注意：这里的一笔交易指买入持有并卖出股票的整个过程，每笔交易你只需要为一次支付手续费。
示例
输入：prices = [1,3,2,8,4,9]，fee = 2
输出：8
解释：在此处买入 prices[0] = 1，在此处卖出 prices[3] = 8，利润 8-1-2 = 5；在此处买入 prices[4] = 4，在此处卖出 prices[5] = 9，利润 9-4-2 = 3；总利润 5+3 = 8

---

在 `solution.js` 中补全函数后运行：

```bash
node verify.js g714
```

---

## 思路讲解

这题有两个等价解法，都值得会：
解法一：贪心（手续费视角）。核心是「把手续费摊到买入价上」，即买入成本记为 `price + fee`。然后维护两个变量：
- `buy`：当前持有的最低成本；
- `profit`：已实现的总利润。
每天先看「今天卖能不能赚」：`prices[i] - buy - 0`（手续费已经在 `buy` 里扣过了），能赚就落袋；再看「今天买是不是更便宜」：`prices[i] - profit` 和 `buy` 取小。

```
let buy = prices[0] + fee, profit = 0;
for (let i = 1; i < prices.length; i++) {
  if (prices[i] + profit > buy) profit = prices[i] + profit - buy;
  else if (prices[i] + fee < buy) buy = prices[i] + fee;
}
```

`prices[i] + profit - buy` 这个式子的含义是：卖出所得 = 当前价 + 之前利润 - 持仓成本。`buy` 用「当前价 + 手续费」更新，保证了每次「买卖」只付一次手续费。
解法二：DP。`dp[i][0]` 表示第 i 天不持股的最大利润，`dp[i][1]` 表示持股。卖出时减 `fee`：

```
dp[i][0] = max(dp[i-1][0], dp[i-1][1] + prices[i] - fee);
dp[i][1] = max(dp[i-1][1], dp[i-1][0] - prices[i]);
```

两版对照：贪心版就是 DP 版的状态压缩 + 合并判断，面试时先写 DP 保证正确，再说「没有冷冻期、手续费固定，可以化成贪心」，是稳妥的答题节奏。
易错：手续费只在卖出时扣一次，别在买入和卖出各扣一次；`buy` 初值要加 `fee`，否则第一笔交易少算手续费。

```
var maxProfit = function (prices, fee) {
  let buy = prices[0] + fee;      // 买入成本（含手续费）
  let profit = 0;
  for (let i = 1; i < prices.length; i++) {
    if (prices[i] + fee < buy) {
      buy = prices[i] + fee;      // 更便宜的买点
    } else if (prices[i] > buy) {
      profit += prices[i] - buy;  // 卖出
      buy = prices[i];            // 关键：不清仓，视作「当天再买入」以承接后续上涨
    }
  }
  return profit;
};
```

复杂度：O(n) / O(1)。要点：`buy = prices[i]` 这一句是全题灵魂——它让「卖出」和「继续持有」两种选择可以无缝衔接。DP 解法见 §7.4.6。
