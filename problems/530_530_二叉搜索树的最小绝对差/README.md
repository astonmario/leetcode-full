# 530. 二叉搜索树的最小绝对差

给你一个二叉搜索树的根节点 `root`，返回树中任意两不同节点值之间的最小差值。差值是一个正数，其数值等于两值之差的绝对值。
示例
输入：root = [4,2,6,1,3]
输出：1

---

在 `solution.js` 中补全函数后运行：

```bash
node verify.js 530
```

---

## 思路讲解

暴力做法是把所有值收进数组、排序、比较相邻，O(n log n)。但既然是 BST，就自带「有序」这个礼物：中序遍历的结果本身就是升序数组，所以直接在遍历过程中比较「当前节点」和「上一个访问的节点」即可，O(n) 时间、O(h) 空间。
关键结论：最小差值一定出现在中序序列的相邻两个元素之间。因为序列已经有序，任意两个不相邻元素的差一定大于它们之间某对相邻元素的差，不可能更小。这一步推理要能说出来，否则面试官会怀疑你只是背了做法。
实现上维护一个 `prev` 指针：

```
if (prev) min = Math.min(min, node.val - prev.val);
prev = node;
```

`prev` 要在「中序的位置」更新（左子树处理完、访问完自己之后），这样下一个节点拿到的就是真正的中序前驱。
易错：`prev` 初值是 `null`，第一次访问最左节点时不能做减法；`min` 初值取 `Infinity`，不要取 0，否则永远返回 0。
延伸：同样用「中序 + prev」还能求「BST 中第 k 小的值」（数到第 k 个就返回）、「BST 转有序双向链表」——这是 BST 题里复用率最高的一个小套路。

```
var getMinimumDifference = function (root) {
  let prev = null, min = Infinity;
  const inorder = (node) => {
    if (!node) return;
    inorder(node.left);
    if (prev !== null) min = Math.min(min, node.val - prev);
    prev = node.val;
    inorder(node.right);
  };
  inorder(root);
  return min;
};
```

复杂度：O(n) / O(h)。
