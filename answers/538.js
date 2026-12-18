// 538. 把二叉搜索树转换为累加树 — reference solution
var convertBST = function (root) {
  let sum = 0;
  const dfs = (node) => {
    if (!node) return;
    dfs(node.right);          // 先右：从大到小
    sum += node.val;
    node.val = sum;
    dfs(node.left);
  };
  dfs(root);
  return root;
}
