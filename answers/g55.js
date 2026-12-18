// 55. 跳跃游戏 — reference solution
var canJump = function (nums) {
  let cover = 0;
  for (let i = 0; i <= cover; i++) {        // i 必须在覆盖范围内
    cover = Math.max(cover, i + nums[i]);
    if (cover >= nums.length - 1) return true;
  }
  return false;
}
