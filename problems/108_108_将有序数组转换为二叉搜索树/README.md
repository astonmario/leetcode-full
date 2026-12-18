# 108. 将有序数组转换为二叉搜索树

给你一个整数数组 `nums`，其中元素已经按升序排列，请你将其转换为一棵高度平衡的二叉搜索树。
高度平衡二叉树是指一个二叉树每个节点的左右两个子树的高度差的绝对值不超过 1。
示例
输入：nums = [-10,-3,0,5,9]
输出：[0,-3,9,-10,null,5]
解释：[0,-10,5,null,-3,null,9] 也是正确答案

---

在 `solution.js` 中补全函数后运行：

```bash
node verify.js 108
```

---

## 思路讲解

要「高度平衡」，就得让左右子树的节点数尽量相等；而数组已经有序，最自然的做法就是每次取中点当根，左半段递归成左子树、右半段递归成右子树。这样每次恰好平分，树高自然是 O(log n)。
递归三步：
1. 区间为空（`left > right`）→ 返回 `null`；
1. 取 `mid = (left + right) >> 1`（向下取整），`new TreeNode(nums[mid])`；
1. 左子树 `build(left, mid - 1)`，右子树 `build(mid + 1, right)`。
区间统一用闭区间 `[left, right]` 最不容易错；如果混用「左闭右开」，`mid` 和递归边界的写法要整套换掉，中途改主意必出 bug。
为什么取中点就平衡：设区间长度 `n`，左右两段的长度最多差 1，所以每层高度差 ≤ 1，归纳下去整棵树都是平衡的。这个论证面试时一句话就能说完。
易错：`(left + right) >> 1` 在 `left + right` 超过 2^31 时会溢出（JS 位运算 32 位），本题 `n ≤ 10^4` 安全；通用写法用 `Math.floor((left + right) / 2)`。另外题目允许多个正确答案（取左中点或右中点都行），不要纠结唯一解。
延伸：109 是「有序链表转 BST」，思路相同，但链表不能 O(1) 随机访问，要用快慢指针找中点或「中序 + 全局指针」的写法。

```
var sortedArrayToBST = function (nums) {
  const build = (l, r) => {
    if (l > r) return null;
    const mid = l + ((r - l) >> 1);
    const node = new TreeNode(nums[mid]);
    node.left = build(l, mid - 1);
    node.right = build(mid + 1, r);
    return node;
  };
  return build(0, nums.length - 1);
};
```

复杂度：O(n) / O(log n)。要点：`l + (r-l)/2` 而不是 `(l+r)/2`，避免大数溢出（JS 里更安全，但习惯要保持）。
