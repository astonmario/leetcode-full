# 669. 修剪二叉搜索树

给你二叉搜索树的根节点 `root`，同时给定最小边界 `low` 和最大边界 `high`。通过修剪二叉搜索树，使得所有节点的值在 `[low, high]` 中。修剪树不应该改变保留在树中的元素的相对结构。
返回修剪后的树根节点。
示例
输入：root = [1,0,2]，low = 1，high = 2
输出：[1,null,2]
输入：root = [3,0,4,null,2,null,null,1]，low = 1，high = 3
输出：[3,2,null,1]

---

在 `solution.js` 中补全函数后运行：

```bash
node verify.js 669
```

---

## 思路讲解

很多人第一版会写成「遍历整棵树，删掉越界节点」，但删除还有一个「孩子归谁」的问题，越想越乱。正确的切入点是：BST 的性质会告诉你「整棵子树该不该留」。
- 若 `root.val < low`：当前节点太小，要删。由于左子树全都比它还小，也全都要删，所以只需递归修剪右子树，把结果返回给上层；
- 若 `root.val > high`：对称，只递归修剪左子树；
- 否则当前节点合法，保留，然后递归修剪左右两边：`root.left = trim(root.left, low, high)`，右边同理，最后 `return root`。
关键在于前两种情况「只递归一边」——这正是 BST 性质带来的剪枝，也是本题和「普通二叉树删除越界节点」的本质区别。少了这个认知，代码会退化成 O(n) 全树遍历而且很容易写错。
易错：`root.val < low` 时返回的是 `trim(root.right)` 而不是 `root.right`——因为右子树里可能仍有小于 `low` 的节点，必须继续修剪（看第二个示例：删掉 0 之后，右子树里的 1 和 2 还要各自判断一次）。
复杂度：O(n) 最坏（树退化成链），平衡时约 O(log n + 输出节点数)。

```
var trimBST = function (root, low, high) {
  if (!root) return null;
  if (root.val < low) return trimBST(root.right, low, high);   // 整个左子树砍掉
  if (root.val > high) return trimBST(root.left, low, high);   // 整个右子树砍掉
  root.left = trimBST(root.left, low, high);
  root.right = trimBST(root.right, low, high);
  return root;
};
```

复杂度：O(n) / O(h)。易错：写成「遍历所有节点再判断是否保留」会破坏结构。
