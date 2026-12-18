// 714. 买卖股票的最佳时机含手续费 — reference solution
var maxProfit = function (prices, fee) {
  let hold = -prices[0], free = 0;
  for (let i = 1; i < prices.length; i++) {
    const newFree = Math.max(free, hold + prices[i] - fee);   // 卖出扣手续费
    const newHold = Math.max(hold, free - prices[i]);
    hold = newHold; free = newFree;
  }
  return free;
}
