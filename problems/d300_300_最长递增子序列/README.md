# 300. 最长递增子序列

给你一个整数数组 `nums`，找到其中最长严格递增子序列的长度。
子序列是由数组派生而来的序列，删除（或不删除）数组中的元素而不改变其余元素的顺序。例如，`[3,6,2,7]` 是数组 `[0,3,1,6,2,2,7]` 的子序列。
示例
输入：nums = [10,9,2,5,3,7,101,18]
输出：4
解释：最长递增子序列是 [2,3,7,101]，长度为 4
输入：nums = [7,7,7,7,7]
输出：1

---

在 `solution.js` 中补全函数后运行：

```bash
node verify.js d300
```

---

## 思路讲解

子序列问题的 DP 定义有一个固定套路：`dp[i]`** 表示「以 `nums[i]` 结尾」的最优值**。为什么必须「以 i 结尾」？因为子序列要求保持顺序，只有把「结尾」定死，才能用 `j < i` 来判断「能不能接上」。
于是：

```
dp[i] = 1;
for (let j = 0; j < i; j++)
  if (nums[j] < nums[i]) dp[i] = Math.max(dp[i], dp[j] + 1);
```

答案是 `Math.max(...dp)`，不是 `dp[n-1]`——最长的那条不一定以最后一个元素结尾。
复杂度 O(n²)。这个写法是所有子序列题（300、674、718、1143、516）的共同骨架，先把「以 i 结尾 + 枚举 j < i」这个模式刻进肌肉。
O(n log n) 的优化：维护一个数组 `tails`，`tails[len]` 表示「长度为 len+1 的递增子序列的最小结尾值」。遍历每个数，用二分找到它应该替换的位置：

```
const pos = lowerBound(tails, x);
tails[pos] = x;
```

`tails` 的长度就是答案。**注意 `tails` 不是真实的子序列**，它只是「各长度下的最优结尾」，所以只能用来求长度，不能还原具体序列——这一点面试常被追问。
易错：严格递增用 `<`（不是 `<=`），二分要用 `lowerBound`（第一个 `>= x` 的位置）；`dp` 初值 1（每个元素自身长度为 1）。

```
var lengthOfLIS = function (nums) {
  const dp = new Array(nums.length).fill(1);
  let res = 1;
  for (let i = 1; i < nums.length; i++) {
    for (let j = 0; j < i; j++) {
      if (nums[j] < nums[i]) dp[i] = Math.max(dp[i], dp[j] + 1);
    }
    res = Math.max(res, dp[i]);
  }
  return res;
};
```

复杂度：O(n²) / O(n)。进阶：贪心 + 二分（`tails` 数组）可做到 O(n log n)——面试官常追问，值得单独准备：

```
var lengthOfLISFast = function (nums) {
  const tails = [];                         // tails[k] = 长度 k+1 的递增子序列的最小结尾
  for (const x of nums) {
    let l = 0, r = tails.length;
    while (l < r) {                         // 找第一个 >= x 的位置
      const mid = (l + r) >> 1;
      if (tails[mid] < x) l = mid + 1; else r = mid;
    }
    tails[l] = x;                           // 替换或追加
  }
  return tails.length;
};
```
