# 701. 二叉搜索树中的插入操作

给定二叉搜索树（BST）的根节点 `root` 和要插入树中的值 `val`，将值插入二叉搜索树，并返回插入后二叉搜索树的根节点。输入数据保证新值和原始 BST 中的任意节点值都不同。
说明：可以存在多种有效的插入方式，只要树在插入后仍是 BST 即可。
示例
输入：root = [4,2,7,1,3]，val = 5
输出：[4,2,7,1,3,5]

---

在 `solution.js` 中补全函数后运行：

```bash
node verify.js 701
```

---

## 思路讲解

插入不需要「重构」，只需要沿着 BST 的查找路径走到一个空位，把新节点挂上去。因为新值一定不等于任何已有值，路径唯一，挂上去之后 BST 性质自动保持。
递归写法的返回值语义是「插入后的子树根」：
- 空节点 → 新建节点返回（这就是插入点）；
- `val < root.val` → `root.left = insert(root.left, val)`；
- `val > root.val` → `root.right = insert(root.right, val)`；
- 最后 `return root`。
`root.left = ...` 这一句看着多余（子树根通常没变），但它正是让「新节点挂上父节点」生效的地方——插入发生在最底层的空位上，靠每一层的赋值一路「接」上来。这也是所有「修改树结构」类题目的统一接口：递归返回新子树，父节点负责接。
迭代写法：用 `cur` 一路走，记住 `parent`，走到 `null` 时给 `parent` 挂左或右。空间 O(1)，面试可作为第二解。
易错：`return root` 必须在最后统一写，不要在每个分支里都 return 一遍；另外 BST 的插入不会引起旋转/再平衡（那是 AVL / 红黑树的事），如果面试官问「插入后会不会不平衡」，答「会，但普通 BST 不管，平衡树才需要旋转」即可。

```
var insertIntoBST = function (root, val) {
  if (!root) return new TreeNode(val);
  let cur = root;
  while (true) {
    if (val < cur.val) {
      if (!cur.left) { cur.left = new TreeNode(val); break; }
      cur = cur.left;
    } else {
      if (!cur.right) { cur.right = new TreeNode(val); break; }
      cur = cur.right;
    }
  }
  return root;
};
```

复杂度：O(h) / O(1)。
