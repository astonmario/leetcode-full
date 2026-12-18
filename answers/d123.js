// 123. 买卖股票的最佳时机 III — reference solution
var maxProfit = function (prices) {
  let buy1 = -prices[0], sell1 = 0;          // 第一次买/卖
  let buy2 = -prices[0], sell2 = 0;          // 第二次买/卖
  for (let i = 1; i < prices.length; i++) {
    buy1 = Math.max(buy1, -prices[i]);                 // 第一次买（不能卖过）
    sell1 = Math.max(sell1, buy1 + prices[i]);         // 第一次卖
    buy2 = Math.max(buy2, sell1 - prices[i]);          // 第二次买（用第一次卖的钱）
    sell2 = Math.max(sell2, buy2 + prices[i]);         // 第二次卖
  }
  return sell2;
}
