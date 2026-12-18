// 700. 二叉搜索树中的搜索 — reference solution
var searchBST = function (root, val) {
  while (root) {
    if (root.val === val) return root;
    root = val < root.val ? root.left : root.right;   // 用 BST 有序性剪枝
  }
  return null;
}
