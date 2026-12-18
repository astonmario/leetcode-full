// 968. 监控二叉树 — reference solution
var minCameraCover = function (root) {
  let res = 0;
  // 返回：0 未覆盖，1 有摄像头，2 已覆盖
  const dfs = (node) => {
    if (!node) return 2;                       // 空节点视为已覆盖
    const left = dfs(node.left);
    const right = dfs(node.right);
    if (left === 2 && right === 2) return 0;   // 孩子都被覆盖 → 自己等父亲管
    if (left === 0 || right === 0) {           // 有孩子没被覆盖 → 必须放
      res++;
      return 1;
    }
    return 2;                                  // 孩子有摄像头 → 自己被覆盖
  };
  if (dfs(root) === 0) res++;                  // 根节点仍未被覆盖
  return res;
}
