# 559. N 叉树的最大深度

给定一棵 N 叉树，找到其最大深度。最大深度是指从根节点到最远叶子节点的最长路径上的节点总数。N 叉树输入按层序遍历序列化，每个节点的子节点数量不定。
示例
输入：root = [1,null,3,2,4,null,5,6]
输出：3

---

在 `solution.js` 中补全函数后运行：

```bash
node verify.js 559
```

---

## 思路讲解

和 104 一模一样的骨架，只是「左右两个孩子」变成了「一个 `children` 数组」，于是 `Math.max(left, right)` 要换成「对 `children` 里的每个孩子求高度、再取最大」。

```
let max = 0;
for (const child of node.children) max = Math.max(max, maxDepth(child));
return max + 1;
```

这里有一个容易被忽略的细节：**叶子节点的 `children` 是空数组**，`max` 初值取 0，循环不执行，返回 `0 + 1 = 1`，正好是「叶子高度为 1」。如果初值写成 `-Infinity`，叶子会返回 `-Infinity + 1`，整条链都错。所以这里的初值必须是 0——它同时承担了「空集合的最大值」这个语义。
理解了「孩子个数不定 → 用循环取 max」，N 叉树的深度、节点数、路径和全都能照搬，不需要重新设计算法。

```
var maxDepth = function (root) {
  if (!root) return 0;
  let max = 0;
  for (const child of root.children) {
    max = Math.max(max, maxDepth(child));
  }
  return max + 1;
};
```

复杂度：O(n) / O(h)。
