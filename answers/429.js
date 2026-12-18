// 429. N 叉树的层序遍历 — reference solution
var levelOrder = function (root) {
const res = [];
if (!root) return res;
const q = [root];
let head = 0;
while (head < q.length) {
const size = q.length - head;
const level = [];
for (let i = 0; i < size; i++) {
  const node = q[head++];
  level.push(node.val);
  for (const child of node.children) q.push(child);  // N 叉与二叉的唯一差别
}
res.push(level);
}
return res;
}
