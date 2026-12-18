# 105. 从前序与中序遍历序列构造二叉树

给定两个整数数组 `preorder` 和 `inorder`，其中 `preorder` 是二叉树的先序遍历，`inorder` 是同一棵树的中序遍历，请构造并返回这棵二叉树。`preorder` 和 `inorder` 中均无重复元素。
示例
输入：preorder = [3,9,20,15,7]，inorder = [9,3,15,20,7]
输出：[3,9,20,null,null,15,7]
图 4-6｜105 的切分：前序第一个元素定根，拿根去中序里切出左右区间，再递归。
flowchart TD
  pre["preorder = [3, 9, 20, 15, 7]"] --> root["根 = preorder[0] = 3"]
  ino["inorder = [9, 3, 15, 20, 7]"] --> find["在中序里找 3：左边 [9]，右边 [15,20,7]"]
  root --> find
  find --> left["左子树：pre [9] + in [9]"]
  find --> right["右子树：pre [20,15,7] + in [15,20,7]"]
  left --> l1["递归到底 → 叶子 9"]
  right --> r1["根 = 20，继续切分"]

---

在 `solution.js` 中补全函数后运行：

```bash
node verify.js 105
```

---

## 思路讲解

和 106 同源：前序的首元素是根，拿它去中序里定位，左边是左子树、右边是右子树，再递归。

```
const idx = inorder.indexOf(preorder[0]);
const root = new TreeNode(preorder[0]);
root.left  = buildTree(preorder.slice(1, 1 + idx), inorder.slice(0, idx));
root.right = buildTree(preorder.slice(1 + idx), inorder.slice(idx + 1));
```

上面是「切片版」，靠 `preorder` 和 `inorder` 的长度相等来自动对齐区间——这是最不容易写错的地方。前序去掉根之后，前 `idx` 个正好属于左子树。
如果面试官要求 O(n)，就不能每次 `indexOf` + `slice`（各 O(n)，总 O(n²)），而要：
1. 用 `Map` 预存 `值 → 中序下标`，定位 O(1)；
1. 不切片，改成递归函数 `build(preL, preR, inL, inR)`，用四个下标划区间。
易错：切分时前序的右区间起点是 `1 + idx`（根占 1 个，左子树占 `idx` 个），少加 1 是最常见的 bug，表现出来是「树结构整体偏左」或者直接死递归。
与 106 的对照：前序 = 根在头 → 左区间在紧跟根的 `[1, 1+idx)`；后序 = 根在尾 → 右区间在 `[len-1-右长, len-1)`。把这两行写在纸上对照一次，比背十道题有用。

```
var buildTree = function (preorder, inorder) {
  const idx = new Map();
  inorder.forEach((v, i) => idx.set(v, i));
  let preIdx = 0;

  const build = (inLeft, inRight) => {
    if (inLeft > inRight) return null;
    const rootVal = preorder[preIdx++];
    const root = new TreeNode(rootVal);
    const mid = idx.get(rootVal);
    root.left = build(inLeft, mid - 1);        // 前序：先左
    root.right = build(mid + 1, inRight);
    return root;
  };
  return build(0, inorder.length - 1);
};
```

复杂度：O(n) / O(n)。对比记忆：后序+中序 → 先建右；前序+中序 → 先建左。
