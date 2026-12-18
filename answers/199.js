// 199. 二叉树的右视图 — reference solution
var rightSideView = function (root) {
const res = [];
if (!root) return res;
const q = [root];
let head = 0;
while (head < q.length) {
const size = q.length - head;
for (let i = 0; i < size; i++) {
  const node = q[head++];
  if (i === size - 1) res.push(node.val);  // 本层最后一个
  if (node.left) q.push(node.left);
  if (node.right) q.push(node.right);
}
}
return res;
}
