// 216. 组合总和 III — reference solution
var combinationSum3 = function (k, n) {
  const res = [], path = [];
  const dfs = (start, sum) => {
    if (sum > n) return;                          // 剪枝 1
    if (path.length === k) {
      if (sum === n) res.push([...path]);
      return;
    }
    for (let i = start; i <= 9 - (k - path.length) + 1; i++) {   // 剪枝 2
      path.push(i);
      dfs(i + 1, sum + i);
      path.pop();
    }
  };
  dfs(1, 0);
  return res;
}
