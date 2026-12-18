// 226. 翻转二叉树 — reference solution
var invertTree = function (root) {
  if (!root) return null;
  [root.left, root.right] = [root.right, root.left];  // 交换
  invertTree(root.left);
  invertTree(root.right);
  return root;
}
