// 404. 左叶子之和 — reference solution
var sumOfLeftLeaves = function (root) {
  const dfs = (node) => {
    if (!node) return 0;
    // 当前节点的左孩子是叶子 → 计入
    if (node.left && !node.left.left && !node.left.right) {
      return node.left.val + dfs(node.right);
    }
    return dfs(node.left) + dfs(node.right);
  };
  return dfs(root);
}
