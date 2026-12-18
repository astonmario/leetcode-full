// 105. 从前序与中序遍历序列构造二叉树 — reference solution
var buildTree = function (preorder, inorder) {
  const idx = new Map();
  inorder.forEach((v, i) => idx.set(v, i));
  let preIdx = 0;

  const build = (inLeft, inRight) => {
    if (inLeft > inRight) return null;
    const rootVal = preorder[preIdx++];
    const root = new TreeNode(rootVal);
    const mid = idx.get(rootVal);
    root.left = build(inLeft, mid - 1);        // 前序：先左
    root.right = build(mid + 1, inRight);
    return root;
  };
  return build(0, inorder.length - 1);
}
