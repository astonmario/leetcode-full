// 101. 对称二叉树 — reference solution
var isSymmetric = function (root) {
  const compare = (a, b) => {
    if (!a && !b) return true;               // 都空
    if (!a || !b) return false;              // 只有一个空
    if (a.val !== b.val) return false;
    return compare(a.left, b.right) && compare(a.right, b.left);  // 交叉比较
  };
  return !root || compare(root.left, root.right);
}
