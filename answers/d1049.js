// 1049. 最后一块石头的重量 II — reference solution
var lastStoneWeightII = function (stones) {
  const sum = stones.reduce((s, v) => s + v, 0);
  const target = sum >> 1;                     // 向下取整
  const dp = new Array(target + 1).fill(0);
  for (const w of stones) {
    for (let j = target; j >= w; j--) {
      dp[j] = Math.max(dp[j], dp[j - w] + w);
    }
  }
  return sum - 2 * dp[target];
}
