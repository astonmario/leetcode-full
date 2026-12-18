// 188. 买卖股票的最佳时机 IV — reference solution
var maxProfit = function (k, prices) {
  const n = prices.length;
  if (n === 0) return 0;
  k = Math.min(k, n >> 1);                     // 优化：交易次数不可能超过 n/2
  const hold = new Array(k + 1).fill(-Infinity);  // 持有：初始不可能
  const free = new Array(k + 1).fill(0);          // 不持有：初始现金 0
  for (const p of prices) {
    for (let t = k; t >= 1; t--) {              // 倒序：保证每次交易只用一次
      hold[t] = Math.max(hold[t], free[t - 1] - p);   // 第 t 次买入
      free[t] = Math.max(free[t], hold[t] + p);       // 第 t 次卖出
    }
  }
  return free[k];
}
