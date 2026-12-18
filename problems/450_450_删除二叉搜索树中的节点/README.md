# 450. 删除二叉搜索树中的节点

给定一个二叉搜索树的根节点 `root` 和一个值 `key`，删除 BST 中的 `key` 对应的节点，并保证 BST 的性质不变，返回删除后 BST 的根节点。
说明：要求算法时间复杂度为 O(h)，h 为树的高度。
示例
输入：root = [5,3,6,2,4,null,7]，key = 3
输出：[5,4,6,2,null,null,7]
解释：另一种正确答案是 [5,2,6,null,4,null,7]
图 4-8｜450 删除节点的三种结构：缺左、缺右、左右都在（用右子树最左节点接左子树）。
flowchart TD
  d["定位到要删除的节点 cur"] --> c1{"cur 没有左孩子？"}
  c1 -->|"是"| r1["用右孩子顶替 cur"]
  c1 -->|"否"| c2{"cur 没有右孩子？"}
  c2 -->|"是"| r2["用左孩子顶替 cur"]
  c2 -->|"否"| r3["左右都在：cur.left 挂到「右子树最左节点」的左孩子上，右孩子顶替 cur"]
  r1 --> p["把结果接回父节点"]
  r2 --> p
  r3 --> p

---

在 `solution.js` 中补全函数后运行：

```bash
node verify.js 450
```

---

## 思路讲解

删除是 BST 里最麻烦的操作，因为要分五种情况（原书重点，必须一次说全）：
1. 没找到 → 返回 `null`（递归到空）；
1. 左右都空（叶子）→ 直接删，返回 `null`；
1. 左空右不空 → 用右孩子顶替自己；
1. 右空左不空 → 用左孩子顶替自己；
1. 左右都不空 → 最麻烦。因为 BST 中序有序，删掉自己后要有节点来「补位」，补位的只能是中序前驱（左子树最大）或中序后继（右子树最小），二者任选其一都合法。
第 5 种的标准做法：找到右子树的最小节点（一路 `while (succ.left)`），把它的值抄到当前节点，然后去右子树里递归删掉那个后继节点。因为后继是右子树里最小的，它一定没有左孩子，所以第二次删除会落在情况 3，一层递归就结束。

```
let succ = root.right;
while (succ.left) succ = succ.left;
root.val = succ.val;
root.right = deleteNode(root.right, succ.val);
```

这里「抄值」而不是「改指针」是有原因的：直接改指针要处理「后继可能有右孩子」的接驳，稍微写错就断链。抄值 + 递归删后继，把复杂情况降解成了已知的简单情况。
易错：返回值的接法必须统一——`root.left = deleteNode(root.left, key)`，靠上层接住「用孩子顶替自己」的结果。如果写成「找到目标后直接 `return root.right`」而没有父节点的赋值，树就从中间断了。

```
var deleteNode = function (root, key) {
  if (!root) return null;
  if (key < root.val) {
    root.left = deleteNode(root.left, key);
  } else if (key > root.val) {
    root.right = deleteNode(root.right, key);
  } else {
    // 找到要删的节点
    if (!root.left) return root.right;         // 情况 1/2：缺左或全空
    if (!root.right) return root.left;         // 情况 3：缺右
    // 情况 4：都不空 → 找右子树最小值
    let succ = root.right;
    while (succ.left) succ = succ.left;
    root.val = succ.val;
    root.right = deleteNode(root.right, succ.val);
  }
  return root;
};
```

复杂度：O(h) / O(h)。易错：`return root.left/right` 是「用孩子顶替自己」，由上层 `root.left = ...` 接住——这是删除类题目的标准接法。
