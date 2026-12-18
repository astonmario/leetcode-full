// 106. 从中序与后序遍历序列构造二叉树 — reference solution
var buildTree = function (inorder, postorder) {
  const idx = new Map();                       // 值 → 中序下标，O(1) 定位
  inorder.forEach((v, i) => idx.set(v, i));
  let postIdx = postorder.length - 1;

  const build = (inLeft, inRight) => {
    if (inLeft > inRight) return null;
    const rootVal = postorder[postIdx--];      // 后序从后往前取根
    const root = new TreeNode(rootVal);
    const mid = idx.get(rootVal);
    // 必须先建右子树：后序是「左右根」，倒序取根时先拿到右子树的根
    root.right = build(mid + 1, inRight);
    root.left = build(inLeft, mid - 1);
    return root;
  };
  return build(0, inorder.length - 1);
}
