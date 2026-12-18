# 98. 验证二叉搜索树

给你一个二叉树的根节点 `root`，判断它是否是一个有效的二叉搜索树。
有效 BST 的定义：节点的左子树只包含严格小于当前节点的数，右子树只包含严格大于当前节点的数，且左右子树本身也必须是 BST。
示例
输入：root = [2,1,3]
输出：true
输入：root = [5,1,4,null,null,3,6]
输出：false
解释：根节点是 5，但右子树的节点 4 小于 5

---

在 `solution.js` 中补全函数后运行：

```bash
node verify.js 98
```

---

## 思路讲解

最直觉的错解是「只比较每个节点和它的左右孩子」：`root.left.val < root.val < root.right.val`。它在第二个示例上就会翻车——`4` 确实小于 `5`（父节点），但 `4` 在根的右子树里，必须大于 `5`。可见 BST 约束的是「整棵子树的值域」，不是「相邻两层」。
正确做法是把值域作为参数往下传：递归函数写成 `check(node, lower, upper)`，表示「以 `node` 为根的子树，所有值必须落在 `(lower, upper)` 这个开区间里」。往左走时上界收紧成 `node.val`，往右走时下界收紧成 `node.val`：

```
check(node.left, lower, node.val) && check(node.right, node.val, upper)
```

初始调用用 `(-Infinity, Infinity)`。用 `Infinity` 而不是 `Number.MAX_SAFE_INTEGER`，可以避免节点值取到边界时的误判。
另一种等价做法：BST 的中序遍历一定是严格递增序列。所以中序遍历一遍、检查是否严格递增即可，只需要一个 `prev` 变量，代码更短，也更适合「顺带求些别的」的变体题。
易错：必须是严格递增/严格区间。题目说「只包含严格小于」，等于的情况（如 `[2,2,2]`）要判 false，所以统一用 `<` 和 `>`，不要写成 `<=`。

```
// 写法一：上下界
var isValidBST = function (root) {
  const valid = (node, low, high) => {
    if (!node) return true;
    if (node.val <= low || node.val >= high) return false;
    return valid(node.left, low, node.val) && valid(node.right, node.val, high);
  };
  return valid(root, -Infinity, Infinity);
};

// 写法二：中序遍历必须严格递增
var isValidBSTInorder = function (root) {
  let prev = -Infinity;
  let ok = true;
  const inorder = (node) => {
    if (!node || !ok) return;
    inorder(node.left);
    if (node.val <= prev) ok = false;
    prev = node.val;
    inorder(node.right);
  };
  inorder(root);
  return ok;
};
```

复杂度：O(n) / O(h)。易错：`-Infinity` 是安全的极值哨兵；若用 `-2**31` 会漏掉更小的节点值。
