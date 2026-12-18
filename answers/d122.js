// 122. 买卖股票的最佳时机 II — reference solution
var maxProfit = function (prices) {
  let hold = -prices[0], free = 0;           // 持有 / 不持有
  for (let i = 1; i < prices.length; i++) {
    const newFree = Math.max(free, hold + prices[i]);      // 卖出
    const newHold = Math.max(hold, free - prices[i]);      // 买入（用昨天不持有的钱）
    hold = newHold; free = newFree;
  }
  return free;
}
