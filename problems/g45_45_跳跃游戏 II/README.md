# 45. 跳跃游戏 II

给定一个长度为 `n` 的 0 索引整数数组 `nums`。初始位置为 `nums[0]`。
每个元素 `nums[i]` 表示从索引 `i` 向前跳转的最大长度。换句话说，如果你在 `nums[i]` 处，你可以跳转到任意 `nums[i] < j <= i + nums[i]` 处。
返回到达 `nums[n-1]` 的最小跳跃次数。生成的测试用例可以到达 `nums[n-1]`。
示例
输入：nums = [2,3,1,1,4]
输出：2
解释：跳到最后一个下标的最小跳跃次数是 2。先跳 1 步到下标 1，再跳 3 步到最后一个下标。
图 6-2｜45 的层式扩张：把「一步能到的范围」当一层，层数就是最少步数。
flowchart TD
  s["步数 ans = 0，当前层边界 end = 0，最远 next = 0"] --> loop["i 从头扫到 nums.length − 2"]
  loop --> upd["next = max(next, i + nums[i])"]
  upd --> chk{"i 走到当前层边界 end？"}
  chk -->|"是"| inc["ans++，end = next（进入下一层）"]
  chk -->|"否"| loop
  inc --> loop
  loop --> done["扫到末尾：ans 就是最少步数"]

---

在 `solution.js` 中补全函数后运行：

```bash
node verify.js g45
```

---

## 思路讲解

55 问「能不能到」，45 问「最少几步」，多了一个「次数」，于是要引入「层」的概念：把「跳 k 步能到达的所有位置」看成第 k 层，问题变成「终点在第几层」。
这正是 BFS 的思想，但不需要队列——因为「每层的范围」是连续的区间，可以用两个指针刻画：
- `curEnd`：当前这一步能到达的最远位置（本层右边界）；
- `nextEnd`：再跳一步能到达的最远位置（下一层右边界）。
遍历数组，在每个位置更新 `nextEnd = max(nextEnd, i + nums[i])`。当 `i` 走到 `curEnd` 时，说明本层走完了，必须再跳一次：`steps++`、`curEnd = nextEnd`。若 `curEnd` 已经覆盖终点，返回 `steps`。

```
for (let i = 0; i < nums.length - 1; i++) {
  nextEnd = Math.max(nextEnd, i + nums[i]);
  if (i === curEnd) { steps++; curEnd = nextEnd; }
}
```

为什么是贪心：每一层都尽量扩到最远，所以「层数」一定是最少的。这和 BFS 的「第一次到达终点即最短」是同一个道理，只是用区间代替了队列。
易错：
- 循环上界写 `nums.length - 1`，不要遍历到最后一个元素（到了终点就不用再跳，多算一次会返回偏大的答案）；
- `steps` 初值取 0，走到 `curEnd` 时才 +1，所以答案是「跳了几次」而不是「经过几个位置」；
- 题目保证可达，不用处理不可达的情况；如果要处理，在 `curEnd` 无法前进时返回 -1。

```
var jump = function (nums) {
  if (nums.length === 1) return 0;
  let curCover = 0, nextCover = 0, steps = 0;
  for (let i = 0; i < nums.length; i++) {
    nextCover = Math.max(nextCover, i + nums[i]);   // 下一跳能到的最远
    if (i === curCover) {                           // 走到当前层边界
      steps++;
      curCover = nextCover;
      if (curCover >= nums.length - 1) break;
    }
  }
  return steps;
};
```

复杂度：O(n) / O(1)。要点：「以覆盖范围分层」是这类题的核心思想，可以解释为「尽量少跳，就每次在一步能到的范围里选能跳最远的点」。
