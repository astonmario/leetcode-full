// 40. 组合总和 II — reference solution
var combinationSum2 = function (candidates, target) {
  const nums = [...candidates].sort((a, b) => a - b);
  const res = [], path = [];
  const dfs = (start, sum) => {
    if (sum === target) { res.push([...path]); return; }
    for (let i = start; i < nums.length; i++) {
      if (sum + nums[i] > target) break;
      // 同层去重：同一层里值相同且不是第一个 → 跳过
      if (i > start && nums[i] === nums[i - 1]) continue;
      path.push(nums[i]);
      dfs(i + 1, sum + nums[i]);
      path.pop();
    }
  };
  dfs(0, 0);
  return res;
}
