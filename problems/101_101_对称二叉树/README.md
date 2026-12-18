# 101. 对称二叉树

给你一个二叉树的根节点 `root`，检查它是否轴对称（即围绕中心轴镜像对称）。
示例
输入：root = [1,2,2,3,4,4,3]
输出：true
输入：root = [1,2,2,null,3,null,3]
输出：false
图 4-2｜101 的镜像关系：外侧配外侧、内侧配内侧——「左子树的左」要和「右子树的右」比。
flowchart TD
  r(("1")) --> l(("2"))
  r --> rr(("2"))
  l --> l1(("3 外侧"))
  l --> l2(("4 内侧"))
  rr --> r1(("4 外侧"))
  rr --> r2(("3 内侧"))

---

在 `solution.js` 中补全函数后运行：

```bash
node verify.js 101
```

---

## 思路讲解

第一反应常常是「左孩子的值等于右孩子的值」，这个直觉在第二层是对的，往下就走不通了。真正的定义是：左子树和右子树互为镜像——`a` 的左孩子要和 `b` 的右孩子比，`a` 的右孩子要和 `b` 的左孩子比，形成「交叉比较」。
这件事直接决定了递归函数要两个参数：

```
const compare = (a, b) => ...
```

很多人卡在这里，是因为脑子里只有「一个节点」的递归函数（`dfs(node)`）这个模板。写题前先问自己一句「我需要在同一次递归里同时看几棵树？」，参数个数就定下来了。
递归的终止条件要一次写全三类，缺一类就会在空指针上崩：
1. `a` 和 `b` 都为空 → 对称，返回 `true`；
1. 只有一个为空 → 不对称，返回 `false`；
1. 值不相等 → 不对称，返回 `false`。
判断完当前这对节点之后，才去合并子问题的结果：`compare(a.left, b.right) && compare(a.right, b.left)`。注意这里是 `&&`，一棵子树破坏对称就整体失败；写成 `||` 会漏判。
迭代写法：把「成对」的节点按 `(左.left, 右.right)`、`(左.right, 右.left)` 的顺序成对入队，每次取出两个比较。本质和递归完全一致，只是把调用栈换成了队列，面试时可以作为第二解补充，用来证明「递归转迭代」的能力。

```
var isSymmetric = function (root) {
  const compare = (a, b) => {
    if (!a && !b) return true;               // 都空
    if (!a || !b) return false;              // 只有一个空
    if (a.val !== b.val) return false;
    return compare(a.left, b.right) && compare(a.right, b.left);  // 交叉比较
  };
  return !root || compare(root.left, root.right);
};
```

复杂度：O(n) / O(h)。易错：写成 `compare(a.left, b.left)` 就变成了「判断两棵树是否相同」。
