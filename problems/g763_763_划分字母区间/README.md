# 763. 划分字母区间

给你一个字符串 `s`。我们要把这个字符串划分为尽可能多的片段，同一字母最多出现在一个片段中。
注意，划分结果需要满足：将所有划分结果按顺序连接，得到的字符串仍然是 `s`。
返回一个表示每个字符串片段的长度的列表。
示例
输入：s = "ababcbacadefegdehijhklij"
输出：[9,7,8]
解释：划分结果为 "ababcbaca"、"defegde"、"hijhklij"，每个字母最多出现在一个片段中

---

在 `solution.js` 中补全函数后运行：

```bash
node verify.js g763
```

---

## 思路讲解

要「同一字母只出现在一个片段」，就必须让片段的边界至少覆盖到「当前片段内所有字母的最后一次出现位置」。于是分两步：
1. 预处理：用一个长度 26 的数组（或 `Map`）记录每个字符最后出现的下标；
1. 扫描：维护 `start`（当前片段起点）和 `end`（当前片段必须到达的最远位置）。访问到 `i` 时，`end = max(end, last[s[i]])`；当 `i === end` 时，说明当前片段的所有字母都不会再出现在后面了，可以切一刀：记录 `end - start + 1`，然后 `start = i + 1`。

```
for (let i = 0; i < s.length; i++) {
  end = Math.max(end, last[s.charCodeAt(i) - 97]);
  if (i === end) { res.push(end - start + 1); start = i + 1; }
}
```

为什么这是贪心：每次都在「最早可能的位置」切，切的越早片段越多，而早切不会影响后面——因为 `end` 已经保证了片段内所有字母的完整范围。这是「局部最优可叠加」的又一个例子。
易错：
- `last` 数组要初始化为 -1 或用 `Map`，否则没出现过的字符会返回 `undefined`，`Math.max` 会变成 `NaN`；
- 更新 `end` 必须在判断 `i === end` 之前，否则会提前切段；
- 用 `s.charCodeAt(i) - 97` 做下标比建 `Map` 快，26 个字母的题目都适用。
复杂度：O(n) 时间、O(1) 空间（26 个桶）。

```
var partitionLabels = function (s) {
  const last = new Map();
  for (let i = 0; i < s.length; i++) last.set(s[i], i);   // 每个字母最后位置
  const res = [];
  let start = 0, end = 0;
  for (let i = 0; i < s.length; i++) {
    end = Math.max(end, last.get(s[i]));   // 扩张右边界
    if (i === end) {                       // 到达边界，切一刀
      res.push(end - start + 1);
      start = end + 1;
    }
  }
  return res;
};
```

复杂度：O(n) / O(1)（字母表固定 26）。要点：这题同时是「双指针」，也是「贪心」——贪心在于「能切就切，切在当前最远处」。
