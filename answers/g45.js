// 45. 跳跃游戏 II — reference solution
var jump = function (nums) {
  if (nums.length === 1) return 0;
  let curCover = 0, nextCover = 0, steps = 0;
  for (let i = 0; i < nums.length; i++) {
    nextCover = Math.max(nextCover, i + nums[i]);   // 下一跳能到的最远
    if (i === curCover) {                           // 走到当前层边界
      steps++;
      curCover = nextCover;
      if (curCover >= nums.length - 1) break;
    }
  }
  return steps;
}
