// 513. 找树左下角的值 — reference solution
var findBottomLeftValue = function (root) {
  const q = [root];
  let head = 0, res = root.val;
  while (head < q.length) {
    const size = q.length - head;
    for (let i = 0; i < size; i++) {
      const node = q[head++];
      if (i === 0) res = node.val;      // 每层第一个，循环结束即为最后一层
      if (node.left) q.push(node.left);
      if (node.right) q.push(node.right);
    }
  }
  return res;
}
