// 121. 买卖股票的最佳时机 — reference solution
var maxProfit = function (prices) {
  let minPrice = Infinity, maxProfit = 0;
  for (const p of prices) {
    minPrice = Math.min(minPrice, p);        // 历史最低价
    maxProfit = Math.max(maxProfit, p - minPrice);
  }
  return maxProfit;
}
