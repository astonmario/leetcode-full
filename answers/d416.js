// 416. 分割等和子集 — reference solution
var canPartition = function (nums) {
  const sum = nums.reduce((s, v) => s + v, 0);
  if (sum % 2 === 1) return false;            // 奇数不可能
  const target = sum / 2;
  const dp = new Array(target + 1).fill(0);
  for (const num of nums) {
    for (let j = target; j >= num; j--) {     // 倒序
      dp[j] = Math.max(dp[j], dp[j - num] + num);
    }
  }
  return dp[target] === target;               // 恰好装满
}
