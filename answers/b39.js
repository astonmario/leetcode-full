// 39. 组合总和 — reference solution
var combinationSum = function (candidates, target) {
  const nums = [...candidates].sort((a, b) => a - b);   // 排序才能 break 剪枝
  const res = [], path = [];
  const dfs = (start, sum) => {
    if (sum === target) { res.push([...path]); return; }
    for (let i = start; i < nums.length; i++) {
      if (sum + nums[i] > target) break;                // 剪枝
      path.push(nums[i]);
      dfs(i, sum + nums[i]);                            // i：可重复选
      path.pop();
    }
  };
  dfs(0, 0);
  return res;
}
