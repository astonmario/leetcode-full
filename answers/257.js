// 257. 二叉树的所有路径 — reference solution
var binaryTreePaths = function (root) {
  const res = [], path = [];
  const dfs = (node) => {
    path.push(node.val);
    if (!node.left && !node.right) {                 // 叶子，收集
      res.push(path.join('->'));
    }
    if (node.left) dfs(node.left);
    if (node.right) dfs(node.right);
    path.pop();                                      // 回溯
  };
  if (root) dfs(root);
  return res;
}
