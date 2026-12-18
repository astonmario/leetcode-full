// 376. 摆动序列 — reference solution
var wiggleMaxLength = function (nums) {
  if (nums.length <= 1) return nums.length;
  let curDiff = 0, preDiff = 0;
  let result = 1;                    // 默认最右端是一个峰值
  for (let i = 0; i < nums.length - 1; i++) {
    curDiff = nums[i + 1] - nums[i];
    // 出现峰值：前一段趋势与当前趋势相反（preDiff=0 兼容起始）
    if ((preDiff <= 0 && curDiff > 0) || (preDiff >= 0 && curDiff < 0)) {
      result++;
      preDiff = curDiff;             // 只在峰值处更新 preDiff
    }
  }
  return result;
}
