// 718. 最长重复子数组 — reference solution
var findLength = function (nums1, nums2) {
  const m = nums1.length, n = nums2.length;
  const dp = new Array(n + 1).fill(0);
  let res = 0;
  for (let i = 1; i <= m; i++) {
    for (let j = n; j >= 1; j--) {           // 一维滚动必须倒序，避免覆盖上一行
      dp[j] = nums1[i - 1] === nums2[j - 1] ? dp[j - 1] + 1 : 0;
      res = Math.max(res, dp[j]);
    }
  }
  return res;
}
