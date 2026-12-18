# 637. 二叉树的层平均值

给定一个非空二叉树的根节点 `root`，以数组的形式返回每一层节点值的平均值。与标准答案误差在 `10^-5` 以内的结果都视为正确。
示例
输入：root = [3,9,20,null,null,15,7]
输出：[3.00000,14.50000,11.00000]
解释：第 0 层平均值为 3，第 1 层为 (9+20)/2 = 14.5，第 2 层为 (15+7)/2 = 11

---

在 `solution.js` 中补全函数后运行：

```bash
node verify.js 637
```

---

## 思路讲解

层序模板 + 每层累加求和，出层时除以本层个数即可，没有额外的算法难点。真正要小心的是求和的变量作用域：`sum` 必须定义在 `for` 循环外层、`while` 循环内层，这样每层开始时自动归零；如果定义在 `while` 外面，就会跨层累加。
JS 特有的一个点：两个整数相除结果本来就是 `Number`（浮点），不存在 C++ 里「整数除法截断」的问题，所以不需要写 `1.0 * sum / size`。反过来，如果你是从 C++ 题解直接抄过来，反而容易多加一层无意义的转换。
精度：题目允许 `10^-5` 的误差。若做「层求和」的变体题，注意 JS 的 `Number` 只能精确表示到 `2^53`，节点值累加超过这个量级会丢精度，那时才需要 `BigInt`。

```
var averageOfLevels = function (root) {
const res = [];
const q = [root];
let head = 0;
while (head < q.length) {
const size = q.length - head;
let sum = 0;
for (let i = 0; i < size; i++) {
  const node = q[head++];
  sum += node.val;
  if (node.left) q.push(node.left);
  if (node.right) q.push(node.right);
}
res.push(sum / size);   // 注意：sum 是 Number，无需转浮点
}
return res;
};
```


复杂度：O(n) / O(n)。易错：题目保证节点值范围不会超 `Number` 精度，但若做「层求和」的变形题，注意 `2^53` 上限。
