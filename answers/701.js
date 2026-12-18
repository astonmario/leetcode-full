// 701. 二叉搜索树中的插入操作 — reference solution
var insertIntoBST = function (root, val) {
  if (!root) return new TreeNode(val);
  let cur = root;
  while (true) {
    if (val < cur.val) {
      if (!cur.left) { cur.left = new TreeNode(val); break; }
      cur = cur.left;
    } else {
      if (!cur.right) { cur.right = new TreeNode(val); break; }
      cur = cur.right;
    }
  }
  return root;
}
