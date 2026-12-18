// 236. 二叉树的最近公共祖先 — reference solution
var lowestCommonAncestor = function (root, p, q) {
  if (!root || root === p || root === q) return root;      // 命中或到底
  const left = lowestCommonAncestor(root.left, p, q);
  const right = lowestCommonAncestor(root.right, p, q);
  if (left && right) return root;                          // 两侧都找到 → 当前就是 LCA
  return left || right;                                    // 一侧找到，往上抛
}
