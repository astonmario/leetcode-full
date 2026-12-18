# 515. 在每个树行中找最大值

给定一棵二叉树的根节点 `root`，请找出该树中每一层的最大节点值，以数组形式返回。
示例
输入：root = [1,3,2,5,3,null,9]
输出：[1,3,9]

---

在 `solution.js` 中补全函数后运行：

```bash
node verify.js 515
```

---

## 思路讲解

层序 + 每层求最大值。写法上和 637（求平均）几乎一样，只是把「累加」换成「打擂台」：进入一层时把 `max` 初始化为 `-Infinity`，再逐个比较。
这里有个 JS 细节值得说：初始化成 `-Infinity` 而不是 `0` 或 `-Number.MAX_VALUE`。节点值可能是负数（题干只保证在 32 位整数范围内），用 `0` 初始化会让「全是负数的层」错误地返回 `0`——这正是 515 最常见的错解，而且是只在负数用例上翻车，本地拿示例跑是过的。
延伸：如果要求「每层最小值」，逻辑完全对称，`Infinity` 初始化即可。如果要求「每层第 k 大」，那就不是一次遍历能解决的，需要每层排序或堆，面试官问到这里其实是在考你会不会判断「模板不够用了」。

```
var largestValues = function (root) {
const res = [];
if (!root) return res;
const q = [root];
let head = 0;
while (head < q.length) {
const size = q.length - head;
let max = -Infinity;              // 注意用 -Infinity，不用 0（节点可能全负）
for (let i = 0; i < size; i++) {
  const node = q[head++];
  if (node.val > max) max = node.val;
  if (node.left) q.push(node.left);
  if (node.right) q.push(node.right);
}
res.push(max);
}
return res;
};
```


复杂度：O(n) / O(n)。易错：初始化用 `0` 会在全负数树上出错。
