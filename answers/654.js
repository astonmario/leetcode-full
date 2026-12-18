// 654. 最大二叉树 — reference solution
var constructMaximumBinaryTree = function (nums) {
  const build = (l, r) => {
    if (l > r) return null;
    let maxIdx = l;
    for (let i = l + 1; i <= r; i++) if (nums[i] > nums[maxIdx]) maxIdx = i;
    const root = new TreeNode(nums[maxIdx]);
    root.left = build(l, maxIdx - 1);
    root.right = build(maxIdx + 1, r);
    return root;
  };
  return build(0, nums.length - 1);
}
