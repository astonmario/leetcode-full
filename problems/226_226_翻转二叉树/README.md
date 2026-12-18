# 226. 翻转二叉树

给你一棵二叉树的根节点 `root`，翻转这棵二叉树（左右互换），并返回其根节点。
示例
输入：root = [4,2,7,1,3,6,9]
输出：[4,7,2,9,6,3,1]
图 4-4｜226 翻转前：`[4,2,7,1,3,6,9]`。
flowchart TD
  a4(("4")) --> a2(("2"))
  a4 --> a7(("7"))
  a2 --> a1(("1"))
  a2 --> a3(("3"))
  a7 --> a6(("6"))
  a7 --> a9(("9"))
图 4-5｜226 翻转后：`[4,7,2,9,6,3,1]`——每个节点都交换左右孩子，整棵树成为镜像。
flowchart TD
  b4(("4")) --> b7(("7"))
  b4 --> b2(("2"))
  b7 --> b9(("9"))
  b7 --> b6(("6"))
  b2 --> b3(("3"))
  b2 --> b1(("1"))

---

在 `solution.js` 中补全函数后运行：

```bash
node verify.js 226
```

---

## 思路讲解

翻转的本质只有一句话：把每个节点的左右孩子交换一次。注意是「每个节点都交换」，不是只交换根——因为整棵树镜像，等价于每一层每个节点都左右互换。
这件事可以放在三种遍历顺序里的任意一种做，顺序不影响结果，只影响「什么时候换」：
- 前序：进入节点就先交换左右孩子，再递归两棵子树。代码最直观，推荐首选。
- 后序：先递归把孩子各自翻好，回到自己时再交换。也正确。
- 中序：有坑，因为中序是「左→中→右」，你在中间交换完之后，原本的右子树变成了新的左子树，接着的「右」递归会重复处理已经翻过的子树，导致翻两次。真要写中序，必须在交换后改为递归同一侧（有专门的写法），面试不建议。
迭代写法：把递归换成一个栈（或队列），弹出节点后交换左右孩子，再把两个孩子压栈。层序也能做，道理一样——只是「访问顺序」不同，交换动作一样。
易错：不要写成「创建一个新节点把值对调」那种模拟，题目要求原地改指针；交换时用中间变量（或 `[a, b] = [b, a]` 解构），别写成 `node.left = node.right; node.right = node.left`，那样两边都指向同一个孩子。

```
// 递归（前序）
var invertTree = function (root) {
  if (!root) return null;
  [root.left, root.right] = [root.right, root.left];  // 交换
  invertTree(root.left);
  invertTree(root.right);
  return root;
};

// 迭代（前序栈）
var invertTreeIter = function (root) {
  if (!root) return null;
  const stack = [root];
  while (stack.length) {
    const node = stack.pop();
    [node.left, node.right] = [node.right, node.left];
    if (node.left) stack.push(node.left);
    if (node.right) stack.push(node.right);
  }
  return root;
};
```

复杂度：O(n) / O(h)。易错：中序写法在两个递归之间交换，会把子树翻回去。
