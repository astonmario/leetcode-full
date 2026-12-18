# 513. 找树左下角的值

给定一个二叉树的根节点 `root`，请找出该二叉树最底层最左边节点的值。假设二叉树中至少有一个节点。
示例
输入：root = [2,1,3]
输出：1
输入：root = [1,2,3,4,null,5,6,null,null,7]
输出：7

---

在 `solution.js` 中补全函数后运行：

```bash
node verify.js 513
```

---

## 思路讲解

两种思路，面试建议两种都提到：
BFS：层序遍历，最后一层的第一个节点就是答案。如果按「每层收集到数组」的写法，最后返回 `res[res.length-1][0]`；如果不想存所有层，就每层记录第一个值、不断覆盖，最后一轮留下的就是答案。
DFS：这题有个很巧的转化——「最底层最左边」= 深度最大的节点里，最先被访问到的那个。所以按「先左后右」做前序，用一个变量记录「当前见过的最大深度」，只有深度严格大于记录值时才更新答案。由于左边先访问，同一深度的后续节点不会覆盖它，天然满足「最左」。

```
if (depth > maxDepth) { maxDepth = depth; res = node.val; }
```

DFS 版本常被当成「回溯 + 全局变量」的练习题：深度作为参数往下传，天然是「进入时 +1、退回时自动恢复」，不需要手动撤销。
易错：DFS 里判断必须用 `>`，写成 `>=` 就会变成「最底层最右边」，因为同深度的后访问节点会覆盖先前的答案。

```
// 层序：取最后一层第一个
var findBottomLeftValue = function (root) {
  const q = [root];
  let head = 0, res = root.val;
  while (head < q.length) {
    const size = q.length - head;
    for (let i = 0; i < size; i++) {
      const node = q[head++];
      if (i === 0) res = node.val;      // 每层第一个，循环结束即为最后一层
      if (node.left) q.push(node.left);
      if (node.right) q.push(node.right);
    }
  }
  return res;
};

// DFS 版本
var findBottomLeftValueDfs = function (root) {
  let maxDepth = -1, res = root.val;
  const dfs = (node, depth) => {
    if (!node) return;
    if (depth > maxDepth) { maxDepth = depth; res = node.val; }  // 同层只认第一个
    dfs(node.left, depth + 1);
    dfs(node.right, depth + 1);
  };
  dfs(root, 0);
  return res;
};
```

复杂度：O(n) / O(n) 或 O(h)。易错：DFS 版用 `>` 而不是 `>=`，否则会被同层右侧节点覆盖。
