// 78. 子集 — reference solution
var subsets = function (nums) {
  const res = [], path = [];
  const dfs = (start) => {
    res.push([...path]);            // 每个节点都收集
    for (let i = start; i < nums.length; i++) {
      path.push(nums[i]);
      dfs(i + 1);
      path.pop();
    }
  };
  dfs(0);
  return res;
}
