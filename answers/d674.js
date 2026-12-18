// 674. 最长连续递增序列 — reference solution
var findLengthOfLCIS = function (nums) {
  let cur = 1, res = 1;
  for (let i = 1; i < nums.length; i++) {
    cur = nums[i] > nums[i - 1] ? cur + 1 : 1;
    res = Math.max(res, cur);
  }
  return res;
}
