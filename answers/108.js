// 108. 将有序数组转换为二叉搜索树 — reference solution
var sortedArrayToBST = function (nums) {
  const build = (l, r) => {
    if (l > r) return null;
    const mid = l + ((r - l) >> 1);
    const node = new TreeNode(nums[mid]);
    node.left = build(l, mid - 1);
    node.right = build(mid + 1, r);
    return node;
  };
  return build(0, nums.length - 1);
}
