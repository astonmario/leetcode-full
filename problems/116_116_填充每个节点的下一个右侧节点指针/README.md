# 116. 填充每个节点的下一个右侧节点指针

给定一棵完美二叉树（所有叶子在同一层，每个父节点都有两个子节点），其所有叶子节点都在同一层，每个父节点都有两个子节点。填充它的每个 `next` 指针，让这个指针指向其下一个右侧节点；如果找不到下一个右侧节点，则将 `next` 指针设置为 `NULL`。初始状态下，所有 `next` 指针都被设置为 `NULL`。
进阶：你只能使用常量级额外空间（递归栈不算）。
示例
输入：root = [1,2,3,4,5,6,7]
输出：[1,#,2,3,#,4,5,6,7,#]
解释：#'表示 NULL，第 0 层 1 → NULL，第 1 层 2→3→NULL，第 2 层 4→5→6→7→NULL

---

在 `solution.js` 中补全函数后运行：

```bash
node verify.js 116
```

---

## 思路讲解

基础版（层序）：层序遍历时维护一个 `prev` 指向本层上一个出队的节点，每来一个新节点就 `prev.next = node`，本层结束时把最后一个节点的 `next` 置空。空间 O(n)，面试先写这个保证正确。
进阶版（O(1) 空间）：既然每层的 `next` 链一旦建好就可以当作「链表」来走，那就没必要再用队列存整层。核心是在处理当前层的同时，把下一层串起来，具体分两种情况：
- 同一个父节点的两个孩子：`head.left.next = head.right`，这是最直接的。
- 跨父节点的两个孩子：`head.right.next = head.next.left`。因为当前层的 `next` 链已经建好了，`head.next` 能直接拿到同层的下一个节点，于是它的左孩子就是「本层最右节点」的右邻居。
外层循环用 `leftmost`（每层最左节点）往下走，`while (leftmost.left)` 保证还有下一层；内层用 `head` 沿 `next` 链横着扫一遍。整个过程只用了几个指针变量。
易错：两个赋值顺序不能颠倒——必须先连同一父节点，再连跨父节点；而且只有当 `head.next` 存在时才能跨，否则会把 `null.left` 写进去。
为什么这题只在完美二叉树上成立：进阶版依赖「左孩子一定存在」和「同层节点一定成对」，树有缺节点时这两条都不成立，所以就有了下一题 117。
`// 通用写法：层序 + 串联var connect = function (root) {if (!root) return root;const q = [root];let head = 0;while (head < q.length) {const size = q.length - head;let prev = null;for (let i = 0; i < size; i++) {  const node = q[head++];  if (prev) prev.next = node;  prev = node;  if (node.left) q.push(node.left);  if (node.right) q.push(node.right);}prev.next = null;}return root;};// O(1) 空间写法（完美二叉树）var connect_O1 = function (root) {if (!root) return root;let leftmost = root;while (leftmost.left) {let head = leftmost;while (head) {  head.left.next = head.right;                       // 同一父节点  if (head.next) head.right.next = head.next.left;   // 跨父节点  head = head.next;}leftmost = leftmost.left;}return root;};`

复杂度：层序 O(n)/O(n)；O(1) 版 O(n)/O(1)。
