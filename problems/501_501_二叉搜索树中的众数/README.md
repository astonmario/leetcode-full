# 501. 二叉搜索树中的众数

给你一个含重复值的二叉搜索树的根节点 `root`，找出并返回其中的所有众数（出现次数最多的元素）。如果树中有不止一个众数，可以按任意顺序返回。
示例
输入：root = [1,null,2,2]
输出：[2]
输入：root = [0]
输出：[0]

---

在 `solution.js` 中补全函数后运行：

```bash
node verify.js 501
```

---

## 思路讲解

如果不管 BST 性质，通用做法是「遍历 + 哈希表计数 + 找最大」，O(n) 空间。但这题给了 BST，就是在暗示你：中序遍历后，相同的值一定连续挨在一起。于是不需要哈希表，只需要三个变量：
- `prev`：上一个访问的节点；
- `count`：当前这个值已经连续出现了几次；
- `maxCount`：目前见过的最大出现次数。
中序遍历时，若 `node.val === prev.val` 就 `count++`，否则 `count = 1`。然后根据 `count` 和 `maxCount` 的关系决定结果集怎么变：
- `count === maxCount` → 把当前值加进结果；
- `count > maxCount` → 清空结果（之前那些「当时的众数」已经不够频了），更新 `maxCount`，再加入当前值。
这里「清空」这个动作是关键，也是本题最容易漏的一步。在 JS 里要注意：如果 `res` 是用 `const res = []` 声明的，清空要写 `res.length = 0`，**不能写 **`res = []`——后者会让 `prev` 之外的所有引用都指向新数组，而外层闭包拿到的还是旧数组，最后返回空。
易错：`count` 的比较必须在每次访问节点后立刻做，不能等整棵树遍历完再统计；`maxCount` 初值取 0，这样第一个节点一定会走「`count > maxCount` → 清空 + 加入」的分支，逻辑自洽。

```
var findMode = function (root) {
  let prev = null, count = 0, maxCount = 0;
  const res = [];
  const inorder = (node) => {
    if (!node) return;
    inorder(node.left);
    if (prev !== null && node.val === prev) count++;
    else count = 1;                          // 新值，重新计数
    if (count > maxCount) { maxCount = count; res.length = 0; res.push(node.val); }
    else if (count === maxCount) res.push(node.val);
    prev = node.val;
    inorder(node.right);
  };
  inorder(root);
  return res;
};
```

复杂度：O(n) / O(h)。易错：`res` 清空用 `res.length = 0`（`res = []` 会切断闭包引用）。
