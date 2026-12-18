# 113. 路径总和 II

给你二叉树的根节点 `root` 和一个整数目标和 `targetSum`，找出所有从根节点到叶子节点路径总和等于给定目标和的路径，返回这些路径的列表。
示例
输入：root = [5,4,8,11,null,13,4,7,2,null,null,5,1]，targetSum = 22
输出：[[5,4,11,2],[5,8,4,5]]

---

在 `solution.js` 中补全函数后运行：

```bash
node verify.js 113
```

---

## 思路讲解

112 的「要所有解」版本，标准的回溯 + 收集结构，也是树形回溯最典型的模板：
1. 进入节点时 `path.push(node.val)`，同时把额度减掉；
1. 如果是叶子且额度归零，就把当前路径拷贝一份存进结果；
1. 递归左右子树；
1. **退出前 **`path.pop()`，把节点从路径里摘掉，让兄弟分支从干净的状态开始。
第 4 步是整个回溯的灵魂。树上的回溯比数组回溯更直观：`push` 发生在「往下走」，`pop` 发生在「往上退」，两者必须严格对称，且都在同一个函数的首尾。
易错（本题最高频）：`res.push([...path])` 的拷贝不能省。如果写 `res.push(path)`，存的是同一个数组的引用，后续 `pop` 会把之前收集的路径全部改掉，最终输出一堆空数组。这个 bug 在 §5 的组合、子集、排列里会反复出现，必须形成肌肉记忆。
另一种写法：用字符串 / 数组累积路径、不做 pop（每次向下传新数组），也正确，但每次递归都要复制，复杂度里多一个 O(n)；面试时提一句「为了省拷贝我用回溯撤销」，是加分点。

```
var pathSum = function (root, targetSum) {
  const res = [], path = [];
  const dfs = (node, remain) => {
    if (!node) return;
    path.push(node.val);
    remain -= node.val;
    if (!node.left && !node.right && remain === 0) {
      res.push([...path]);          // 深拷贝
    }
    dfs(node.left, remain);
    dfs(node.right, remain);
    path.pop();                     // 回溯
  };
  dfs(root, targetSum);
  return res;
};
```

## 复杂度：O(n²)（最坏每层都拷贝）/ O(h)。易错：`res.push(path)` 不拷贝 → 结果全空。

### 4.3 二叉树的修改与构造

这一类题的特点是「要动结构」，思路几乎都是后序（先处理完子树再动自己）或者前序（先定根再递归建子树）。
