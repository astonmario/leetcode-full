// 518. 零钱兑换 II — reference solution
var change = function (amount, coins) {
  const dp = new Array(amount + 1).fill(0);
  dp[0] = 1;
  for (const coin of coins) {                // 物品在外层 → 组合
    for (let j = coin; j <= amount; j++) {   // 正序 → 可重复选
      dp[j] += dp[j - coin];
    }
  }
  return dp[amount];
}
