// 235. 二叉搜索树的最近公共祖先 — reference solution
var lowestCommonAncestor = function (root, p, q) {
  const lo = Math.min(p.val, q.val), hi = Math.max(p.val, q.val);
  while (root) {
    if (root.val < lo) root = root.right;
    else if (root.val > hi) root = root.left;
    else return root;                    // 落在区间内
  }
  return null;
}
