// 309. 最佳买卖股票时机含冷冻期 — reference solution
var maxProfit = function (prices) {
  let hold = -prices[0];        // 持有
  let sold = 0;                 // 今天卖出（明天进入冷冻）
  let rest = 0;                 // 冷冻期或不操作
  for (let i = 1; i < prices.length; i++) {
    const newHold = Math.max(hold, rest - prices[i]);   // 只能从「冷冻/不操作」状态买
    const newSold = hold + prices[i];                   // 今天卖
    const newRest = Math.max(rest, sold);               // 昨天卖 → 今天冷冻
    hold = newHold; sold = newSold; rest = newRest;
  }
  return Math.max(sold, rest);
}
