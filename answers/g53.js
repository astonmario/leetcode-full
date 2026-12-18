// 53. 最大子数组和 — reference solution
var maxSubArray = function (nums) {
  let sum = 0, max = -Infinity;
  for (const n of nums) {
    sum += n;
    if (sum > max) max = sum;
    if (sum < 0) sum = 0;            // 重新开始
  }
  return max;
}
