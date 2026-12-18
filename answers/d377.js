// 377. 组合总和 IV — reference solution
var combinationSum4 = function (nums, target) {
  const dp = new Array(target + 1).fill(0);
  dp[0] = 1;
  for (let j = 0; j <= target; j++) {        // 容量在外层 → 排列
    for (const num of nums) {
      if (j >= num) dp[j] += dp[j - num];
    }
  }
  return dp[target];
}
