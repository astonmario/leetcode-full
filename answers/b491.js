// 491. 递增子序列 — reference solution
var findSubsequences = function (nums) {
  const res = [], path = [];
  const dfs = (start) => {
    if (path.length >= 2) res.push([...path]);
    const used = new Set();                    // 只作用于本层
    for (let i = start; i < nums.length; i++) {
      if (used.has(nums[i])) continue;         // 本层去重
      if (path.length && nums[i] < path[path.length - 1]) continue;  // 保持递增
      used.add(nums[i]);
      path.push(nums[i]);
      dfs(i + 1);
      path.pop();
    }
  };
  dfs(0);
  return res;
}
