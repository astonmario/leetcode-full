# 404. 左叶子之和

给定二叉树的根节点 `root`，返回所有左叶子之和。
左叶子的定义：如果某个节点是其父节点的左孩子，且它本身没有子节点，那么它是一个左叶子。
示例
输入：root = [3,9,20,null,null,15,7]
输出：24
解释：左叶子是 9 和 15，和为 24

---

在 `solution.js` 中补全函数后运行：

```bash
node verify.js 404
```

---

## 思路讲解

这题唯一的难点是「站在父节点才能判断左叶子」。站在一个节点自己身上，你只能知道「我是不是叶子」，无法知道「我是左孩子还是右孩子」——这个信息只有父亲有。所以遍历到某个节点时，要提前看它的左孩子：

```
if (node.left && !node.left.left && !node.left.right) sum += node.left.val;
```

这三个条件缺一不可：`node.left` 存在（确实有左孩子）、左孩子没有左孩子、左孩子没有右孩子（确实是叶子）。
如果是遍历型写法（前序/中序/后序都行，本题与顺序无关），在每个节点上都做一次上述判断即可；如果写成「递归函数带一个 `isLeft` 参数」，也能做，但要小心根节点的 `isLeft` 该传什么——这也是为什么「看父节点的左孩子」更省事。
易错：不要写成 `if (!node.left) return 0` 之类的提前返回，那会漏掉整棵右子树的左叶子；另外空节点直接返回 0，不要在里面判断叶子。
延伸：把条件反过来就是「右叶子之和」，两侧都算就是「所有叶子之和」，可以用同一套模板。

```
var sumOfLeftLeaves = function (root) {
  const dfs = (node) => {
    if (!node) return 0;
    // 当前节点的左孩子是叶子 → 计入
    if (node.left && !node.left.left && !node.left.right) {
      return node.left.val + dfs(node.right);
    }
    return dfs(node.left) + dfs(node.right);
  };
  return dfs(root);
};
```

复杂度：O(n) / O(h)。易错：把「左子树的所有叶子之和」当答案（会算进右叶子）。
