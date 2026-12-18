// 111. 二叉树的最小深度 — reference solution
var minDepth = function (root) {
  if (!root) return 0;
  if (!root.left && !root.right) return 1;          // 叶子
  if (!root.left) return 1 + minDepth(root.right);  // 只有右
  if (!root.right) return 1 + minDepth(root.left);  // 只有左
  return 1 + Math.min(minDepth(root.left), minDepth(root.right));
}
