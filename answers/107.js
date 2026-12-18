// 107. 二叉树的层次遍历 II — reference solution
var levelOrderBottom = function (root) {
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
  if (node.left) q.push(node.left);
  if (node.right) q.push(node.right);
}
res.push(level);
}
return res.reverse();
}
