// 637. 二叉树的层平均值 — reference solution
var averageOfLevels = function (root) {
const res = [];
const q = [root];
let head = 0;
while (head < q.length) {
const size = q.length - head;
let sum = 0;
for (let i = 0; i < size; i++) {
  const node = q[head++];
  sum += node.val;
  if (node.left) q.push(node.left);
  if (node.right) q.push(node.right);
}
res.push(sum / size);   // 注意：sum 是 Number，无需转浮点
}
return res;
}
