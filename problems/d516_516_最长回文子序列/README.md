# 516. 最长回文子序列

给你一个字符串 `s`，找出其中最长的回文子序列，并返回该序列的长度。
子序列定义为：不改变剩余字符顺序的情况下，删除某些字符或者不删除任何字符形成的一个序列。
示例
输入：s = "bbbab"
输出：4
解释：一个可能的最长回文子序列为 "bbbb"
输入：s = "cbbd"
输出：2
解释：一个可能的最长回文子序列为 "bb"

---

在 `solution.js` 中补全函数后运行：

```bash
node verify.js d516
```

---

## 思路讲解

和 647 的区别只有「子序列」vs「子串」——不受连续性约束，能跳过字符，所以求的是最长长度而不是「是否回文」。
`dp[i][j]` 表示「`s[i..j]` 内最长回文子序列的长度」：
- 首尾相同：`dp[i][j] = dp[i+1][j-1] + 2`（两端都纳入）；
- 首尾不同：`dp[i][j] = max(dp[i+1][j], dp[i][j-1])`（至少舍掉一端）。
初始化：`dp[i][i] = 1`（单字符是长度 1 的回文）；`i > j` 的区间长度为 0（空区间）。
遍历顺序同样是命门：依赖「左下」，所以 `i` 要从大到小、`j` 从小到大，或者按区间长度递增。

```
for (let i = n - 1; i >= 0; i--)
  for (let j = i + 1; j < n; j++)
    dp[i][j] = s[i] === s[j] ? dp[i+1][j-1] + 2 : Math.max(dp[i+1][j], dp[i][j-1]);
```

为什么「相同就 +2」不用再取 max：两端相同，把它们都纳入一定不会更差——这是回文子序列的单调性（同 LCS 的「相同即 +1」）。
与 647 的对照表：
易错：`dp[i][i] = 1` 漏了会导致单字符直接返回 0；`i` 必须倒序；`j` 从 `i+1` 开始（`i === j` 已在初始化时处理）。

```
var longestPalindromeSubseq = function (s) {
  const n = s.length;
  const dp = Array.from({ length: n }, () => new Array(n).fill(0));
  for (let i = n - 1; i >= 0; i--) {
    dp[i][i] = 1;
    for (let j = i + 1; j < n; j++) {
      if (s[i] === s[j]) dp[i][j] = dp[i + 1][j - 1] + 2;
      else dp[i][j] = Math.max(dp[i + 1][j], dp[i][j - 1]);
    }
  }
  return dp[0][n - 1];
};
```

复杂度：O(n²) / O(n²)。易错：`i` 必须从 `n-1` 往 `0` 遍历——因为 `dp[i][j]` 依赖 `dp[i+1][...]`（下一行），顺序反了拿到的是 0。

### 7.7 动态规划总结

做题顺序与「换皮」关系图（原书总结篇的核心）：

```
斐波那契 / 爬楼梯（线性递推）
   └─ 不同路径（二维递推）→ 不同路径 II（加障碍）
01 背包（容量倒序）
   ├─ 416 分割等和子集（能不能装满）
   ├─ 1049 最后一块石头（尽量装满）
   ├─ 494 目标和（装满的方案数）→ 组合计数
   └─ 474 一和零（二维容量）
完全背包（容量正序）
   ├─ 518 组合数（物品在外）
   ├─ 377 排列数（容量在外）→ 与 70 爬楼梯同源
   ├─ 322 / 279 最少个数（求最值，顺序无关）
   └─ 139 单词拆分（顺序敏感 → 容量在外）
打家劫舍（相邻约束）→ 环形 → 树形
股票（状态机）→ 次数维 / 冷冻期 / 手续费
子序列
   ├─ LCS（1143）→ 1035 不相交的线
   ├─ 编辑距离（72）→ 583 删除操作 → 392 判断子序列 → 115 不同子序列
   └─ 回文（647 计数 / 516 子序列）
```

三条最高频的面试追问：
1. 「为什么 01 背包要倒序，完全背包要正序？」
倒序保证 `dp[j - w]` 还是「上一行」的值（物品只能用一次）；正序时 `dp[j-w]` 已被本行更新，等于允许重复使用。
1. 「为什么组合用物品在外层，排列用容量在外层？」
物品在外时，同一组合只会按固定顺序被构造一次（组合）；容量在外时，每个容量都重新尝试所有物品，顺序不同的方案会被重复计数（排列）。
1. 「能不能优化空间？」

## 一维滚动数组（行依赖 → 单行覆盖）；若依赖多个状态（股票），用常量变量；若依赖上一行的左侧（1143、718），内层倒序或额外变量保存旧值。

## 8. 附录 A：其他高频模式 JS 模板速查

四本专题书只讲二叉树/回溯/贪心/DP，但 Hot 100 的第一梯队里还有链表、哈希、双指针、滑动窗口、栈。这部分没有原书讲解可依，我按同一套风格补齐模板，配合 §2 的题单使用。

### A1 链表

```
// 反转链表（206，T1，必须肌肉记忆）
var reverseList = function (head) {
  let pre = null, cur = head;
  while (cur) {
    const next = cur.next;
    cur.next = pre;
    pre = cur;
    cur = next;
  }
  return pre;
};

// 合并两个有序链表（21，T1）
var mergeTwoLists = function (a, b) {
  const dummy = new ListNode(-1);
  let tail = dummy;
  while (a && b) {
    if (a.val <= b.val) { tail.next = a; a = a.next; }
    else { tail.next = b; b = b.next; }
    tail = tail.next;
  }
  tail.next = a || b;          // 剩余部分直接接上
  return dummy.next;
};

// 环形链表 II（142，T2）：快慢指针 + 数学
var detectCycle = function (head) {
  let slow = head, fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) {                 // 相遇
      let p = head;
      while (p !== slow) { p = p.next; slow = slow.next; }
      return p;                          // 入环点
    }
  }
  return null;
};
```

要点：哑节点（dummy）是链表题的第一生产力；`fast && fast.next` 的判断顺序不能反。

### A2 二分查找

```
// 标准模板（左闭右闭）
function binarySearch(nums, target) {
  let l = 0, r = nums.length - 1;
  while (l <= r) {                    // 闭区间用 <=
    const mid = l + ((r - l) >> 1);
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) l = mid + 1;
    else r = mid - 1;
  }
  return -1;
}

// 找左边界（34 的第一问）：第一个 >= target 的位置
function lowerBound(nums, target) {
  let l = 0, r = nums.length;         // 左闭右开
  while (l < r) {
    const mid = (l + r) >> 1;
    if (nums[mid] < target) l = mid + 1;
    else r = mid;                     // 收缩到 mid
  }
  return l;                           // 可能等于 nums.length
}
```

要点：**区间开闭决定 `while` 条件和 `r` 的更新方式**——这是二分最高频的 bug 来源。找边界统一用「左闭右开 + `r = mid`」最不容易错。

### A3 滑动窗口

图 A-1｜滑动窗口的收缩循环：`right` 负责扩张，`while` 负责收缩，答案在「满足条件」的那一刻更新。
flowchart TD
  r["right 右移：把新元素加入窗口"] --> chk{"窗口满足条件？"}
  chk -->|"还不满足"| r
  chk -->|"满足了"| upd["更新答案（长度 / 计数）"]
  upd --> l["left 右移：从窗口移除元素"]
  l --> chk
  r --> endc["right 到末尾：结束"]

```
// 通用骨架（3 无重复最长子串 / 76 最小覆盖子串 / 209 长度最小子数组）
function slidingWindow(s) {
  const window = new Map();
  let left = 0, res = 0;
  for (let right = 0; right < s.length; right++) {
    加入(s[right]);                          // 扩张
    while (/* 窗口不满足条件 */) {
      移出(s[left]);                         // 收缩
      left++;
    }
    记录答案;                                // 满足条件时更新
  }
  return res;
}
```

要点：「什么时候扩、什么时候缩、在哪记录答案」是三个独立决策。写代码前先在纸上写清这三句，再套模板。

### A4 单调栈

图 A-2｜单调栈的结算时机：元素入栈时不知道自己多大，被弹出那一刻才知道「右边第一个更大值」。
flowchart TD
  s["遍历到下标 i，值 x"] --> c{"栈非空且栈顶值 ≤ x？"}
  c -->|"是"| pop["弹出栈顶 j：它的「右边第一个更大值」就是 x，结算答案"]
  pop --> c
  c -->|"否"| push["i 入栈（等待更大的元素来结算它）"]
  push --> s
  s --> done["遍历结束：栈里剩下的元素右边没有更大值"]

```
// 739 每日温度（T3）：找右边第一个更大的元素
var dailyTemperatures = function (T) {
  const res = new Array(T.length).fill(0);
  const stack = [];                    // 存下标，栈内温度单调递减
  for (let i = 0; i < T.length; i++) {
    while (stack.length && T[i] > T[stack[stack.length - 1]]) {
      const idx = stack.pop();
      res[idx] = i - idx;
    }
    stack.push(i);
  }
  return res;
};
```

要点：栈里放下标而不是值（要算距离）；84 柱状图、496、503、42 接雨水都是同一套骨架。

### A5 堆与快速选择

```
// JS 没有内置堆；Top-K 面试通常允许排序，要求 O(n) 时用快速选择
var findKthLargest = function (nums, k) {
  const target = nums.length - k;                 // 第 k 大 = 升序第 n-k 位
  const quickSelect = (l, r) => {
    const pivot = nums[r];
    let p = l;
    for (let i = l; i < r; i++) {
      if (nums[i] < pivot) { [nums[p], nums[i]] = [nums[i], nums[p]]; p++; }
    }
    [nums[p], nums[r]] = [nums[r], nums[p]];
    if (p === target) return nums[p];
    return p < target ? quickSelect(p + 1, r) : quickSelect(l, p - 1);
  };
  return quickSelect(0, nums.length - 1);
};
```

要点：先写 `nums.sort((a,b)=>a-b)` 的 O(n log n) 版本并说明复杂度，再提快选的平均 O(n)——不要一上来就写快选，现场容易写崩。

### A6 前缀和

```
// 560 和为 K 的子数组（T2）：前缀和 + 哈希
var subarraySum = function (nums, k) {
  const map = new Map([[0, 1]]);      // 前缀和 0 出现 1 次（空前缀）
  let sum = 0, count = 0;
  for (const n of nums) {
    sum += n;
    if (map.has(sum - k)) count += map.get(sum - k);
    map.set(sum, (map.get(sum) || 0) + 1);
  }
  return count;
};
```

## 要点：`map` 的初值 `[[0,1]]` 是最容易漏的一行；用 `Map` 而非 `Object`，避免数值 key 被转成字符串。

## 9. 总索引：题号 → 专题 → 梯队

梯队含义：T1 = Hot 100 第一梯队（必须肌肉记忆）、T2 = 第二梯队（理解思路能写出来）、T3 = 第三梯队（看一遍题解有印象）、— = 不在 Hot 100 榜单内但属于专题必刷。
本手册未展开、但属于 Hot 100 第一/二梯队（见 §2 题单与附录 A 模板）：
1 两数之和、206 反转链表、15 三数之和、5 最长回文子串、20 有效的括号、21 合并两个有序链表、3 无重复字符的最长子串、76 最小覆盖子串、23 合并 K 个升序链表、146 LRU 缓存、11 盛最多水的容器、42 接雨水、49 字母异位词分组、128 最长连续序列、560 和为 K 的子数组、239 滑动窗口最大值、394 字符串解码、84 柱状图中最大的矩形、25 K 个一组翻转链表、142 环形链表 II、148 排序链表、543 二叉树的直径、437 路径总和 III、124 二叉树中的最大路径和、207 课程表。

## 这 25 题建议单独排一份「每日 2 题」清单刷完——它们占了一二梯队的一半以上，且都不是四本专题书的重点。

## 10. 附录 B：资料来源与版本说明

本手册整合自以下材料（本地 PDF，作者：程序员 Carl，「代码随想录」）：
整合时做的处理：
1. 去重：四本书重复的「关于代码随想录」前言与推广、重复的模板章节（递归三部曲、回溯三部曲、DP 五步曲）只保留一份；重复题目（53、122、714）在索引中标注双位置，代码只给一次并互相引用。
1. 代码重写：原文全部为 C++ 且代码在 PDF 中为图片、字符间存在断字，无法直接转录。本版按 LeetCode JavaScript 环境重写，保留原书关键技巧（`index` 自减遍历、哑节点、`row±col` 对角线标记、滚动数组、`Infinity` 不可达标记），并按思路重写而非逐行直译。
1. 结构重组：原书按「专题」组织且各书独立；本手册改为「求职 → 路线 → 方法论 → 专题 → 索引」五层，并新增 §1.4（前端专属补充）、§8（其他高频模式模板）、§9（统一索引）三处原创内容。
1. 保留原意：所有「原书提醒」「原书强调」的论证（贪心举反证、DP debug 灵魂三问、回溯必须严格顺序、BST 中序递增、01 背包倒序）均保留原表述。
1. 数据时效：§1.3 城市公司清单为原书 2021 年版，仅作筛选框架，投递前需核对官网在招岗位。
1. 插图重绘：原书的树形图、搜索树、dp 表和流程图都是位图，无法转录。本版的 37 张图按原书文字描述重新绘制为 Mermaid（递归树、回溯搜索树、二叉搜索树、状态机、依赖方向图等），不是原图扫描件；因此图上标注的是本书的示例数据，与原书示例可能不同。
建议的下一步：
- 把 §2.2 第三梯队 + §9 末尾的 25 题排成 6 周打卡表。
- 每道题按「一句话思路 → 白板手写 → 上机验证 → 隔天复述」四步走。

## - 简历按 §1.1 逐条自查，尤其「精通」与「10 万行代码」两处措辞。

本手册为学习资料整理，题目与思路版权归「代码随想录」（程序员 Carl）所有；JS 题解与结构性补充为本次整合新增。
