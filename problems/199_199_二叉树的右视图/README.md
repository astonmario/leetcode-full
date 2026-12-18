# 199. 二叉树的右视图

给定一棵二叉树的根节点 `root`，想象自己站在它的右侧，按照从顶部到底部的顺序，返回从右侧所能看到的节点值（也就是每一层最右边的那一个）。
示例
输入：root = [1,2,3,null,5,null,4]
输出：[1,3,4]

---

在 `solution.js` 中补全函数后运行：

```bash
node verify.js 199
```

---

## 思路讲解

「右视图」翻译成人话就是：每一层取最右边那个节点。所以最直接的实现是在层序遍历里判断 `i === size - 1`，也就是本层最后一个出队的节点，把它收进结果。
第二种写法是 DFS：先递归右子树、再递归左子树，用一个 `depth` 记录当前深度，只要第一次到达某个深度，这个节点一定是该层最右侧的节点（因为右子树优先，最先被访问到的就是最右）。DFS 写法不需要队列，代码更短，但依赖「先右后左」这个遍历顺序，写反了就变成左视图了。
两种写法的取舍：层序更直观、不会写错顺序，面试时优先写它；如果面试官追问「不用队列怎么做」，再补 DFS 版本。
易错：DFS 版本里「第一次到达该深度」的判断要放在递归入口，且 `res.length === depth` 时记录，别用 `res[depth] = node.val` 覆盖——覆盖会拿到该层最后一个被访问的节点，也就是最左边的。

```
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
};
```


复杂度：O(n) / O(n)。
