# 117. 填充每个节点的下一个右侧节点指针 II

给定一棵二叉树（不保证是完美二叉树），填充它的每个 `next` 指针，指向其下一个右侧节点；找不到则设为 `NULL`。
进阶：只能使用常量级额外空间。
示例
输入：root = [1,2,3,4,5,null,7]
输出：[1,#,2,3,#,4,5,7,#]

---

在 `solution.js` 中补全函数后运行：

```bash
node verify.js 117
```

---

## 思路讲解

116 的进阶写法在缺节点的树上会崩：`head.next.left` 可能是 `null`，下一层就断了。解决办法是给下一层造一个哑头节点（dummy），用 `tail` 指针往这条「正在施工的链」后面挂节点：
- 遍历当前层（靠上一层已建好的 `next` 链横着走），遇到 `cur.left` 就挂上去，遇到 `cur.right` 再挂上去；
- 挂的过程天然跳过了空孩子，所以缺节点不再是问题；
- 当前层走完后，`dummy.next` 就是下一层的第一个真实节点，直接让 `cur = dummy.next` 继续下一轮。
哑节点在这里的作用和在链表题里完全一样：避免为「第一个节点」写特判。没有 dummy 的话，你得先找到下一层第一个非空孩子，再单独处理「谁是头」，代码会翻一倍。
易错：循环终止条件是 `cur` 变成 `null`（说明下一层没有节点了），不要写成 `while (dummy.next)`——那会在最后一层多跑一轮空转，虽然结果碰巧正确，但逻辑是错的。

```
var connect = function (root) {
  if (!root) return root;
  let cur = root;
  while (cur) {
    const dummy = new Node(0);   // 下一层的哑头
    let tail = dummy;
    while (cur) {                // 遍历当前层（靠 next 链）
      if (cur.left) { tail.next = cur.left; tail = tail.next; }
      if (cur.right) { tail.next = cur.right; tail = tail.next; }
      cur = cur.next;
    }
    cur = dummy.next;            // 跳到下一层第一个真实节点
  }
  return root;
};
```

复杂度：O(n) / O(1)。易错：`cur = dummy.next` 若为 `null` 循环结束——这正是终止条件，不要写成 `while (dummy.next)`。

## 8 道层序题的共同点：模板不变，只改「每层收集什么」。面试时先说这句话，能立刻体现你掌握了模式。

### 4.2 二叉树的属性与判断
