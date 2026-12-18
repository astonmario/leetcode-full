// 669. 修剪二叉搜索树 — reference solution
var trimBST = function (root, low, high) {
  if (!root) return null;
  if (root.val < low) return trimBST(root.right, low, high);   // 整个左子树砍掉
  if (root.val > high) return trimBST(root.left, low, high);   // 整个右子树砍掉
  root.left = trimBST(root.left, low, high);
  root.right = trimBST(root.right, low, high);
  return root;
}
