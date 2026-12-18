// 530. 二叉搜索树的最小绝对差 — reference solution
var getMinimumDifference = function (root) {
  let prev = null, min = Infinity;
  const inorder = (node) => {
    if (!node) return;
    inorder(node.left);
    if (prev !== null) min = Math.min(min, node.val - prev);
    prev = node.val;
    inorder(node.right);
  };
  inorder(root);
  return min;
}
