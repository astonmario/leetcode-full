# 111. 二叉树的最小深度

给定一个二叉树，找出其最小深度。最小深度是从根节点到最近叶子节点的最短路径上的节点数。
说明：叶子节点是指没有子节点的节点。
示例
输入：root = [3,9,20,null,null,15,7]
输出：2
输入：root = [2,null,3,null,4,null,5,null,6]
输出：5

---

在 `solution.js` 中补全函数后运行：

```bash
node verify.js 111
```

---

## 思路讲解

看起来只是把 104 的 `max` 改成 `min`，但直接改必错。原因是：空子树的高度是 0，可它并不构成一条路径。如果某个节点只有左孩子，`min(左高, 右高=0)` 会得到 0，最小值就被「不存在的右子树」抢走了。
正确做法是把「只有一个孩子」的情况单独拆出来：
- 左空右不空 → 只能走右边，返回 `1 + 右高`；
- 右空左不空 → 只能走左边，返回 `1 + 左高`；
- 两边都不空 → 才是真正的 `1 + min(左高, 右高)`。
第二组示例就是专门用来打这个坑的：整棵树是一条向右下延伸的斜链 `[2,null,3,null,4,null,5,null,6]`，答案 5。如果只写 `1 + min(left, right)`，第一个节点就会因为左孩子为空而返回 1，答案变成 1。
一句话记法：最大深度不怕空，最小深度怕空——最大值里空树返回 0 不会影响结果，最小值里空树返回 0 会污染结果。

```
var minDepth = function (root) {
  if (!root) return 0;
  if (!root.left && !root.right) return 1;          // 叶子
  if (!root.left) return 1 + minDepth(root.right);  // 只有右
  if (!root.right) return 1 + minDepth(root.left);  // 只有左
  return 1 + Math.min(minDepth(root.left), minDepth(root.right));
};
```

复杂度：O(n) / O(h)。易错：这是「求最值类」题目里唯一必须分类讨论的，面试高频陷阱。迭代法用层序，遇到第一个叶子就返回当前层数，效率更好。
