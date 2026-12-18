// 113. 路径总和 II — reference solution
var pathSum = function (root, targetSum) {
  const res = [], path = [];
  const dfs = (node, remain) => {
    if (!node) return;
    path.push(node.val);
    remain -= node.val;
    if (!node.left && !node.right && remain === 0) {
      res.push([...path]);          // 深拷贝
    }
    dfs(node.left, remain);
    dfs(node.right, remain);
    path.pop();                     // 回溯
  };
  dfs(root, targetSum);
  return res;
}
