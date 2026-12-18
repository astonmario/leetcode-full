# 107. 二叉树的层次遍历 II

给你二叉树的根节点 `root`，返回其节点值自底向上的层序遍历：先输出最底层，再往上，层内仍然从左到右。
示例
输入：root = [3,9,20,null,null,15,7]
输出：[[15,7],[9,20],[3]]

---

在 `solution.js` 中补全函数后运行：

```bash
node verify.js 107
```

---

## 思路讲解

这道题是 102 的「输出顺序变形」，最省事的做法就是完全复用 102 的模板，最后把结果数组整体倒过来：`res.reverse()`。
为什么不能改队列？很多人第一反应是「把左右孩子反过来入队」或者「用 unshift 从头部塞层」。前者会把层内顺序也弄反（变成从右到左），后者虽然结果对了但每次插入都是 O(n)，整体退化。区分清楚两个方向的翻转：
- 要翻转层与层之间的顺序 → 收集完再 `reverse()`，一次 O(层数)，可以忽略。
- 要翻转层内的顺序 → 调整孩子的入队顺序，或者收集完对每层再 `reverse()`。
面试时的小加分：主动说明「我只是在输出层做了一次反转，遍历本身没变，复杂度仍然是 O(n)」，比闷头改循环更能体现你对模板的掌控。

```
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
};
```


复杂度：O(n) / O(n)。
