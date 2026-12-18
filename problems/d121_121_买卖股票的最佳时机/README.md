# 121. 买卖股票的最佳时机

给定一个数组 `prices`，它的第 `i` 个元素 `prices[i]` 表示一支给定股票第 `i` 天的价格。
你只能选择某一天买入这只股票，并选择在未来的某一个不同的日子卖出该股票。设计一个算法来计算你所能获取的最大利润。
返回你可以从这笔交易中获取的最大利润。如果你不能获取任何利润，返回 `0`。
示例
输入：prices = [7,1,5,3,6,4]
输出：5
解释：在第 2 天（股票价格 = 1）买入，在第 5 天（股票价格 = 6）卖出，最大利润 6 - 1 = 5
输入：prices = [7,6,4,3,1]
输出：0

---

在 `solution.js` 中补全函数后运行：

```bash
node verify.js d121
```

---

## 思路讲解

只能交易一次，所以问题就是「找一个最小的前缀买点，再找一个最大的后缀卖点」。遍历一遍，维护「到目前为止的最低价格」`minPrice`，每天用「今天价格 - minPrice」更新答案：

```
let minPrice = Infinity, maxProfit = 0;
for (const p of prices) {
  minPrice = Math.min(minPrice, p);
  maxProfit = Math.max(maxProfit, p - minPrice);
}
```

顺序不能反：必须先更新 `minPrice` 再算利润，还是先算利润再更新？两种都能过，但语义不同——「先算利润」保证不会「当天买当天卖」（利润为 0，无害），「先更新」则允许同日买卖。本题要求「未来某一天卖出」，同日不算，所以严格来说应该先算利润、后更新最小值。这个细节面试不一定会揪，但讲到就是加分。
DP 视角（五步曲）：用状态机写也一样，`dp[i][0]` 表示「第 i 天不持股的最大现金」，`dp[i][1]` 表示「持股」。因为只允许一次交易，持股状态只能来自「从未交易过」：

```
dp[i][1] = Math.max(dp[i-1][1], -prices[i]);      // 只能买一次
dp[i][0] = Math.max(dp[i-1][0], dp[i-1][1] + prices[i]);
```

易错：全部下跌时返回 0（`maxProfit` 初值 0，不交易），不要返回负数。

```
var maxProfit = function (prices) {
  let minPrice = Infinity, maxProfit = 0;
  for (const p of prices) {
    minPrice = Math.min(minPrice, p);        // 历史最低价
    maxProfit = Math.max(maxProfit, p - minPrice);
  }
  return maxProfit;
};
```

复杂度：O(n) / O(1)。要点：贪心视角（维护最低价）比 DP 更简洁；DP 视角是 `dp[i][0] = max(dp[i-1][0], -prices[i])`、`dp[i][1] = max(dp[i-1][1], dp[i-1][0]+prices[i])`。两种都能说，面试更稳。
