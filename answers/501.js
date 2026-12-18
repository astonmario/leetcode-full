// 501. 二叉搜索树中的众数 — reference solution
var findMode = function (root) {
  let prev = null, count = 0, maxCount = 0;
  const res = [];
  const inorder = (node) => {
    if (!node) return;
    inorder(node.left);
    if (prev !== null && node.val === prev) count++;
    else count = 1;                          // 新值，重新计数
    if (count > maxCount) { maxCount = count; res.length = 0; res.push(node.val); }
    else if (count === maxCount) res.push(node.val);
    prev = node.val;
    inorder(node.right);
  };
  inorder(root);
  return res;
}
