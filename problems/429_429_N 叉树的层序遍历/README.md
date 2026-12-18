# 429. N 叉树的层序遍历

给定一棵 N 叉树的根节点 `root`，返回其节点值的层序遍历（即从左到右，逐层遍历）。N 叉树的每个节点用一个数组 `children` 存放所有子节点。
示例
输入：root = [1,null,3,2,4,null,5,6]
输出：[[1],[3,2,4],[5,6]]

---

在 `solution.js` 中补全函数后运行：

```bash
node verify.js 429
```

---

## 思路讲解

和 102 唯一的区别是「两个孩子」变成了「一个 `children` 数组」。所以内层不再是两次 `if`，而是把 `children` 整个遍历一遍全部入队。

```
for (const child of node.children) q.push(child);
```


这个改动看起来微不足道，但它揭示了层序模板的通用形态：所谓「下一层的节点」，就是「当前节点所有孩子的集合」，与孩子有几个、存在哪（`left/right` 还是 `children`）无关。理解了这一点，N 叉树的层序、最大深度、路径问题都能一次迁移过去，不用重新背模板。
易错：N 叉树节点的 `children` 一定存在但可能为空数组，所以直接 `for...of` 不会报错；而有些变体题（如 559 的输入）里 `children` 可能为 `undefined`，那才需要 `node.children || []`。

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
  for (const child of node.children) q.push(child);  // N 叉与二叉的唯一差别
}
res.push(level);
}
return res;
};
```


复杂度：O(n) / O(n)。前端关联：DOM 就是 N 叉树，这个模板可以直接用来做「按层遍历 DOM」。
