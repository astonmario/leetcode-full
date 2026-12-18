// 714. 买卖股票的最佳时机含手续费 — reference solution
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
}
