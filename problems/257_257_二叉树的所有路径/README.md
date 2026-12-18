# 257. 二叉树的所有路径

给你一个二叉树的根节点 `root`，按任意顺序返回所有从根节点到叶子节点的路径。叶子节点是指没有子节点的节点。路径格式为 `"1->2->5"` 这样的字符串。
示例
输入：root = [1,2,3,null,5]
输出：["1->2->5","1->3"]

---

在 `solution.js` 中补全函数后运行：

```bash
node verify.js 257
```

---

## 思路讲解

这是回溯思想在树上的第一次亮相，也是理解「路径类题目」的入口。核心是维护一条「当前路径」，进入节点时加入、离开节点时撤销，走到叶子就把整条路径收集起来。
写法上有两种风格：
- 字符串直接传：`path + "->" + node.val`。因为字符串是不可变的，每次拼接都产生新值，天然不需要手动撤销，代码最短。缺点是每个节点都复制一次字符串，深树上有额外开销。
- 数组 + 回溯：`path.push(val)` … `path.pop()`。这是回溯的标准形态，也是面试官更想看的那种——因为它能直接迁移到 113（路径总和 II）、257 的变体、以及后面的组合/排列题。
判断叶子要写 `!node.left && !node.right`，不能只写 `!node.left`，否则「只有右孩子的节点」会被误判成叶子，提前收集一条不完整的路径。
易错：如果用数组收集结果，`res.push([...path])` 必须拷贝。`res.push(path)` 存进去的是同一个数组引用，后面 `pop` 会把已经收集好的路径也一起改掉，最后得到一堆空数组——这是所有回溯题的头号 Bug，后面 §5 还会反复出现。

```
var binaryTreePaths = function (root) {
  const res = [], path = [];
  const dfs = (node) => {
    path.push(node.val);
    if (!node.left && !node.right) {                 // 叶子，收集
      res.push(path.join('->'));
    }
    if (node.left) dfs(node.left);
    if (node.right) dfs(node.right);
    path.pop();                                      // 回溯
  };
  if (root) dfs(root);
  return res;
};
```

复杂度：O(n²)（字符串拼接）/ O(h)。易错：忘记 `path.pop()` 会导致不同分支互相污染；`join` 要在收集时做，别存数组引用。
