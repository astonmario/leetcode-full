# 700. 二叉搜索树中的搜索

给定二叉搜索树（BST）的根节点 `root` 和一个整数值 `val`。你需要在 BST 中找到节点值等于 `val` 的节点，返回以该节点为根的子树；如果节点不存在，返回 `null`。
示例
输入：root = [4,2,7,1,3]，val = 2
输出：[2,1,3]

---

在 `solution.js` 中补全函数后运行：

```bash
node verify.js 700
```

---

## 思路讲解

这道题是「二叉搜索树为什么快」的最小演示。BST 的铁律是：左子树所有节点 < 根 < 右子树所有节点。所以查找不需要两边都走，只需要比较一次、往一个方向走：
- `val < root.val` → 答案只可能在左边；
- `val > root.val` → 答案只可能在右边；
- 相等 → 找到了。
这一步把「遍历整棵树」变成「沿着一条路径下降」，复杂度从 O(n) 降到 O(h)，平衡时是 O(log n)。面试时要主动说出这一点，因为很多人在 BST 题里仍然写「左右都递归」，等于白白扔掉了 BST 的性质。
迭代写法更贴近工程直觉，也省掉递归栈：

```
while (root) {
  if (root.val === val) return root;
  root = val < root.val ? root.left : root.right;
}
return null;
```

易错：不要忘了「找不到返回 null」，`while` 自然退出时 `root` 就是 `null`，直接 `return root` 即可；另外 BST 题目里一旦出现「两边都递归」，就要警惕自己是不是没用上有序性。

```
var searchBST = function (root, val) {
  while (root) {
    if (root.val === val) return root;
    root = val < root.val ? root.left : root.right;   // 用 BST 有序性剪枝
  }
  return null;
};
```

复杂度：O(h) / O(1)。要点：递归版只是把 `while` 换成 return 调用，面试写迭代更稳（不怕深树栈溢出）。
