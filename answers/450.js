// 450. 删除二叉搜索树中的节点 — reference solution
var deleteNode = function (root, key) {
  if (!root) return null;
  if (key < root.val) {
    root.left = deleteNode(root.left, key);
  } else if (key > root.val) {
    root.right = deleteNode(root.right, key);
  } else {
    // 找到要删的节点
    if (!root.left) return root.right;         // 情况 1/2：缺左或全空
    if (!root.right) return root.left;         // 情况 3：缺右
    // 情况 4：都不空 → 找右子树最小值
    let succ = root.right;
    while (succ.left) succ = succ.left;
    root.val = succ.val;
    root.right = deleteNode(root.right, succ.val);
  }
  return root;
}
