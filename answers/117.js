// 117. 填充每个节点的下一个右侧节点指针 II — reference solution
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
}
