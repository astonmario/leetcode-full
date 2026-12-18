# 93. 复原 IP 地址

有效 IP 地址正好由四个整数（每个整数位于 `0` 到 `255` 之间组成，且不能含有前导 `0`）组成，整数之间用 `'.'` 分隔。
给定一个只包含数字的字符串 `s`，用以表示一个 IP 地址，返回所有可能的有效 IP 地址，这些地址可以通过在 `s` 中插入 `'.'` 来形成。你不能重新排序或删除 `s` 中的任何数字，可以按任何顺序返回答案。
示例
输入：s = "25525511135"
输出：["255.255.11.135","255.255.111.35"]
输入：s = "0000"
输出：["0.0.0.0"]
输入：s = "101023"
输出：["1.0.10.23","1.0.102.3","10.1.0.23","10.10.2.3","101.0.2.3"]

---

在 `solution.js` 中补全函数后运行：

```bash
node verify.js b93
```

---

## 思路讲解

切割问题的另一个变体，但比 131 多了一个「段数固定为 4」的强约束。这个约束非常好用，因为它同时给出了剪掉大量分支的依据：
1. 段数剪枝：已经切了 3 段，第 4 段必须把剩下的全部吃掉；切满 4 段还没到末尾，直接返回。
1. 长度剪枝：每段最长 3 位。所以本层的 `i` 最多枚举到 `start + 2`，写成 `i < Math.min(s.length, start + 3)`。
1. 剩余长度剪枝：切完这一段后，剩下的字符数必须够填满剩余段（每段至少 1 位），也不该超过剩余段的上限（每段最多 3 位）。这一步能让代码快一个数量级，面试时说出来很加分。
合法段的判断集中在 `isValid(str)`：长度 1~3、不以 `'0'` 开头（除非长度为 1）、数值 ≤ 255。用 `Number(str)` 比较即可，不必逐位算。

```
const seg = s.slice(start, i + 1);
if (!isValid(seg)) continue;   // 注意是 continue
```

易错：
- `"0"` 合法但 `"01"` 不合法——「不能有前导 0」这条最常被漏；
- 最后一段收集时用 `path.join('.')`，别手动拼字符串再 trim；
- `s.length > 12` 时直接返回 `[]`（4 段 × 3 位），是个便宜的预剪枝。

```
var restoreIpAddresses = function (s) {
  const res = [], path = [];
  const valid = (str) => {
    if (str.length > 3) return false;
    if (str.length > 1 && str[0] === '0') return false;   // 前导 0
    return Number(str) <= 255;
  };
  const dfs = (start) => {
    if (path.length === 4) {
      if (start === s.length) res.push(path.join('.'));
      return;
    }
    for (let i = start; i < s.length && i - start < 3; i++) {
      const seg = s.slice(start, i + 1);
      if (!valid(seg)) break;                  // 不合法就 break（后面只会更长）
      path.push(seg);
      dfs(i + 1);
      path.pop();
    }
  };
  dfs(0);
  return res;
};
```

复杂度：`O(3^4)`（极小数） / O(4)。易错：`valid` 里 `'0'` 的前导判断容易漏；`break` 与 `continue` 的区别——超过 3 位后必然不合法，用 `break`。

### 5.3 子集问题
