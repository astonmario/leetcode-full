# 102. 二叉树的层序遍历

给你二叉树的根节点 `root`，返回其节点值的层序遍历（即逐层地，从左到右访问所有节点）。
示例
输入：root = [3,9,20,null,null,15,7]
输出：[[3],[9,20],[15,7]]

---

在 `solution.js` 中补全函数后运行：

```bash
node verify.js 102
```

---

## 思路讲解

层序遍历（BFS）和 §3.1.4 的三种深度优先遍历是两套完全不同的机制：DFS 用「栈 / 递归」沿一条路走到底再回退，BFS 用「队列」把同一层的节点摊开、一层一层往外扩。所以二叉树题里只要出现「层」「每一层」「按层输出」「每层的最右 / 最大值 / 平均值」，第一反应就该是 BFS，而不是硬套递归。
模板的关键只有一条：进循环时先量出当前队列里有多少个节点，这个数字就是本层的宽度。因为你在处理这一层的过程中会不断把下一层的孩子 `push` 进同一个队列，如果不提前把宽度固定住，`for` 循环就会把下一层的节点也算进来，结果变成「所有节点塞进一层」。

```
const size = q.length - head;   // 本层宽度，先定死
for (let i = 0; i < size; i++) { /* 只处理这 size 个 */ }
```


这里用 `head` 下标代替 `q.shift()`，是 JS 里必须知道的一个坑：`shift()` 要把整个数组元素前移一位，单次 O(n)，套在两层循环里整体会退化到 O(n²)。用一个只增不减的指针当队头，取队头就是 O(1)，`q.length - head` 就是当前层剩下的节点数。
单层的处理顺序是固定的：弹出节点 → 收集值 → 左孩子入队 → 右孩子入队。顺序一换，层内顺序就不再是「从左到右」；只有题目明确要求从右往左时才需要调整入队顺序。

```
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
  if (node.left) q.push(node.left);
  if (node.right) q.push(node.right);
}
res.push(level);
}
return res;
};
```


复杂度：时间 O(n)，空间 O(n)（队列最宽时为一层的节点数）。易错：`size` 必须在进入 `for` 之前固定，否则会边遍历边把下一层的节点算进来。
