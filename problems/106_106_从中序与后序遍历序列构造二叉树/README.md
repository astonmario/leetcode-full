# 106. 从中序与后序遍历序列构造二叉树

给定两个整数数组 `inorder` 和 `postorder`，其中 `inorder` 是二叉树的中序遍历，`postorder` 是同一棵树的后序遍历，请构造并返回这棵二叉树。`inorder` 和 `postorder` 中均无重复元素。
示例
输入：inorder = [9,3,15,20,7]，postorder = [9,15,7,20,3]
输出：[3,9,20,null,null,15,7]

---

在 `solution.js` 中补全函数后运行：

```bash
node verify.js 106
```

---

## 思路讲解

构造类题目只有一个核心动作：找到根，把数组切成「左子树区间 / 右子树区间」，然后递归。区别只在于「根从哪里来」。
后序遍历的顺序是「左 右 根」，所以后序数组的最后一个元素一定是整棵树的根。拿到根之后，去中序数组里找它的位置——中序是「左 根 右」，根左边全是左子树节点、右边全是右子树节点。这样两个数组都被切成了两段，且左子树的节点个数在两段里必然相等，这就是切分的校验点。
递归时最容易被绕晕的是边界下标。后序的切分有个著名的坑：如果按「左闭右开」习惯，后序的右子树区间是 `[i - leftInLen, i - 1)`，其中 `i` 是后序末尾（根）。更省事的写法是不传下标，直接对数组切片：

```
const leftIn  = inorder.slice(0, idx);
const rightIn = inorder.slice(idx + 1);
const leftPost  = postorder.slice(0, leftIn.length);
const rightPost = postorder.slice(leftIn.length, postorder.length - 1);
```

切片会多一次 O(n) 拷贝，总复杂度 O(n²)，但 n 最多几百，够用且不易错。面试加分写法：预先用 `Map` 存「值 → 中序下标」，并且用下标区间代替切片，复杂度降到 O(n)。
易错：105（前序 + 中序）里根在前序开头，切分方向相反——前序是 `[1, leftPre.length)` 取左、剩余取右，和后序刚好镜像。两题一起刷，把「根的来源 + 切分方向」记成一张表，就不会混。

```
var buildTree = function (inorder, postorder) {
  const idx = new Map();                       // 值 → 中序下标，O(1) 定位
  inorder.forEach((v, i) => idx.set(v, i));
  let postIdx = postorder.length - 1;

  const build = (inLeft, inRight) => {
    if (inLeft > inRight) return null;
    const rootVal = postorder[postIdx--];      // 后序从后往前取根
    const root = new TreeNode(rootVal);
    const mid = idx.get(rootVal);
    // 必须先建右子树：后序是「左右根」，倒序取根时先拿到右子树的根
    root.right = build(mid + 1, inRight);
    root.left = build(inLeft, mid - 1);
    return root;
  };
  return build(0, inorder.length - 1);
};
```

复杂度：O(n) / O(n)。易错：① 必须先递归右子树再左子树（后序倒序的必然结果）；② 每次 `slice` 数组会退化成 O(n²)，用下标边界代替。
