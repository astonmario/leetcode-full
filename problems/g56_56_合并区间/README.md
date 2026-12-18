# 56. 合并区间

以数组 `intervals` 表示若干个区间的集合，其中单个区间为 `intervals[i] = [starti, endi]`。请你合并所有重叠的区间，并返回一个不重叠的区间数组，该数组需恰好覆盖输入中的所有区间。
示例
输入：intervals = [[1,3],[2,6],[8,10],[15,18]]
输出：[[1,6],[8,10],[15,18]]
解释：区间 [1,3] 和 [2,6] 重叠，将它们合并为 [1,6]

---

在 `solution.js` 中补全函数后运行：

```bash
node verify.js g56
```

---

## 思路讲解

合并区间是「按左端点排序」最典型的应用：
1. 按左端点升序排序。排序后，能合并的区间一定相邻——因为如果 `A` 和 `C` 重叠，那么夹在它们中间的 `B`（起点不早于 A）必然也与它们重叠。
1. 维护结果数组，每次拿「最后一个已合并区间」和当前区间比较：
- 若 `当前.start <= 最后.end` → 重叠，合并成 `[最后.start, max(最后.end, 当前.end)]`；
- 否则 → 不重叠，`push` 当前区间。

```
intervals.sort((a,b) => a[0] - b[0]);
const res = [intervals[0]];
for (let i = 1; i < intervals.length; i++) {
  const last = res[res.length - 1];
  if (intervals[i][0] <= last[1]) last[1] = Math.max(last[1], intervals[i][1]);
  else res.push(intervals[i]);
}
```

**为什么 `end` 要取 **`max`：`[[1,10],[2,3]]` 里后一个区间完全被包含，合并后还是 `[1,10]`，如果直接赋成 `3` 就把范围缩小了。这是本题唯一的计算细节。
易错：
- 边界相接算重叠（`<=`），因为 `[1,3]` 和 `[3,5]` 合并成 `[1,5]` 是符合题意的连续区间；
- 排序必须用数值比较函数，`sort()` 默认按字符串比较，`[1,10]` 会排在 `[2,3]` 前面吗？不会，但 `[10,...]` 和 `[2,...]` 会乱序；
- 不要原地修改输入数组（除非题目允许），面试时提一句「我新建 res，避免污染入参」是加分项。
复杂度：O(n log n) 排序 + O(n) 合并。

```
var merge = function (intervals) {
  const arr = [...intervals].sort((a, b) => a[0] - b[0]);
  const res = [arr[0]];
  for (let i = 1; i < arr.length; i++) {
    const last = res[res.length - 1];
    if (arr[i][0] <= last[1]) {                 // 重叠
      last[1] = Math.max(last[1], arr[i][1]);   // 扩右端
    } else {
      res.push([...arr[i]]);
    }
  }
  return res;
};
```

复杂度：O(n log n) / O(n)。易错：`res.push(arr[i])` 会修改输入数组（浅引用），要拷贝。

### 6.4 需要一点数学的贪心
