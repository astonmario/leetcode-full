// 77. 组合 — reference solution
var combine = function (n, k) {
  const res = [], path = [];
  const dfs = (start) => {
    if (path.length === k) { res.push([...path]); return; }
    // 剪枝：i 最多到 n - (k - path.length) + 1
    for (let i = start; i <= n - (k - path.length) + 1; i++) {
      path.push(i);
      dfs(i + 1);        // i+1：元素不能重复用
      path.pop();
    }
  };
  dfs(1);
  return res;
}
