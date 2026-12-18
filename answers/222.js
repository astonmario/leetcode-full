// 222. 完全二叉树的节点个数 — reference solution
var countNodes = function (root) {
  if (!root) return 0;
  let lh = 0, rh = 0;
  let l = root, r = root;
  while (l) { lh++; l = l.left; }
  while (r) { rh++; r = r.right; }
  if (lh === rh) return (1 << lh) - 1;      // 满二叉树，注意 lh<=30 时位运算安全
  return 1 + countNodes(root.left) + countNodes(root.right);
}
