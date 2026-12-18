// 515. 在每个树行中找最大值 — reference solution
var largestValues = function (root) {
const res = [];
if (!root) return res;
const q = [root];
let head = 0;
while (head < q.length) {
const size = q.length - head;
let max = -Infinity;              // 注意用 -Infinity，不用 0（节点可能全负）
for (let i = 0; i < size; i++) {
  const node = q[head++];
  if (node.val > max) max = node.val;
  if (node.left) q.push(node.left);
  if (node.right) q.push(node.right);
}
res.push(max);
}
return res;
}
