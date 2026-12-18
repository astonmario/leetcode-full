// 213. 打家劫舍 II — reference solution
var rob = function (nums) {
  const n = nums.length;
  if (n === 1) return nums[0];
  const robRange = (l, r) => {                  // 闭区间 [l, r] 的线性打家劫舍
    let prev2 = 0, prev1 = 0;
    for (let i = l; i <= r; i++) {
      const cur = Math.max(prev1, prev2 + nums[i]);
      prev2 = prev1;
      prev1 = cur;
    }
    return prev1;
  };
  return Math.max(robRange(0, n - 2), robRange(1, n - 1));
}
