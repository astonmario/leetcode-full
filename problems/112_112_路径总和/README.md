# 112. 路径总和

给你二叉树的根节点 `root` 和一个表示目标和的整数 `targetSum`。判断该树中是否存在根节点到叶子节点的路径，这条路径上所有节点值相加等于目标和。如果存在返回 `true`，否则返回 `false`。
示例
输入：root = [5,4,8,11,null,13,4,7,2,null,null,null,1]，targetSum = 22
输出：true
输入：root = [1,2,3]，targetSum = 5
输出：false

---

在 `solution.js` 中补全函数后运行：

```bash
node verify.js 112
```

---

## 思路讲解

「路径求和」最漂亮的写法是不累加，而是递减：把 `targetSum` 当成一个「还差多少」的额度，每经过一个节点就减去它的值。走到叶子时如果额度刚好变 0，就说明这条路径成立。
这样写的好处是递归函数只需要一个参数，不用维护「当前和」，也不用回溯撤销——因为 `targetSum - node.val` 是作为值传下去的，函数返回后原变量不变。这类「把状态放进参数里」的技巧在前缀和、组合求和题里反复出现。
终止条件是必须在叶子判断，不能在中途节点判 0：
- 空节点 → 返回 `false`；
- 叶子节点 → 判断 `targetSum === node.val`（或先减再判 0）；
- 否则 → 递归左右，任一为真即真。
为什么不能中途判？因为题目要求「到叶子」，如果中途额度就归零了，后面还得继续走，路径就不完整了。
易错：第二个示例是「1→2 只有 3，不等于 5」但树里没有更长的路径。若只写 `if (root.val === targetSum) return true` 而不判叶子，遇到「1 加上孩子 0」这类用例会误判。

```
var hasPathSum = function (root, targetSum) {
  if (!root) return false;
  if (!root.left && !root.right) return targetSum === root.val;  // 叶子
  return hasPathSum(root.left, targetSum - root.val)
      || hasPathSum(root.right, targetSum - root.val);
};
```

复杂度：O(n) / O(h)。易错：空树直接返回 `false`（不能返回 `targetSum === 0`）。
