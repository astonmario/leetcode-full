// 337. 打家劫舍 III — reference solution
var rob = function (root) {
  // 返回 [不偷当前节点, 偷当前节点]
  const dfs = (node) => {
    if (!node) return [0, 0];
    const [lNo, lYes] = dfs(node.left);
    const [rNo, rYes] = dfs(node.right);
    const notRob = Math.max(lNo, lYes) + Math.max(rNo, rYes);  // 不偷：孩子随意
    const doRob = node.val + lNo + rNo;                        // 偷：孩子必须不偷
    return [notRob, doRob];
  };
  const [a, b] = dfs(root);
  return Math.max(a, b);
}
