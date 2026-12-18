// 494. 目标和 — reference solution
var findTargetSumWays = function (nums, target) {
  const sum = nums.reduce((s, v) => s + v, 0);
  if (Math.abs(target) > sum || (sum + target) % 2 !== 0) return 0;
  const bag = (sum + target) / 2;
  const dp = new Array(bag + 1).fill(0);
  dp[0] = 1;                               // 凑出 0 有 1 种方案（什么都不选）
  for (const num of nums) {
    for (let j = bag; j >= num; j--) {
      dp[j] += dp[j - num];                // 求方案数：累加而不是取 max
    }
  }
  return dp[bag];
}
