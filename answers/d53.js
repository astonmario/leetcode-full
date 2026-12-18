// 53. 最大子数组和（DP 视角） — reference solution
var maxSubArray = function (nums) {
  let prev = nums[0], res = nums[0];
  for (let i = 1; i < nums.length; i++) {
    prev = Math.max(nums[i], prev + nums[i]);   // 要么接着累，要么重新开始
    res = Math.max(res, prev);
  }
  return res;
}
