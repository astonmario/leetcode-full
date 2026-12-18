# 377. 组合总和 IV

给你一个由不同整数组成的数组 `nums`，和一个目标整数 `target`。请你从 `nums` 中找出并返回总和为 `target` 的元素组合的个数。
题目数据保证答案符合 32 位整数范围。
注意：顺序不同的序列被视作不同的组合。
示例
输入：nums = [1,2,3]，target = 4
输出：7
解释：所有可能的组合为：(1,1,1,1)、(1,1,2)、(1,2,1)、(1,3)、(2,1,1)、(2,2)、(3,1)

---

在 `solution.js` 中补全函数后运行：

```bash
node verify.js d377
```

---

## 思路讲解

这道题和 518 的代码几乎一样，但循环顺序相反，而这个差别恰好是「排列 vs 组合」的分水岭。看示例就明白：`(1,1,2)`、`(1,2,1)`、`(2,1,1)` 被算成 3 种，说明顺序是敏感的。
要生成「所有排列」，就必须让每个位置都重新考虑所有硬币，所以：

```
dp[0] = 1;
for (let j = 1; j <= target; j++)        // 容量在外
  for (const num of nums)                // 物品在内
    if (j >= num) dp[j] += dp[j - num];
```

含义也变了：`dp[j]` 表示「凑出金额 j 的排列数」。递推时 `dp[j - num]` 代表「先凑出 j-num 的所有方案，再把 num 追加到末尾」，因为追加的位置可以不同，所以每一种来源都对应一种新的排列。
与 518 的对照记忆法：
- 先想「我要不要区分顺序」；
- 不区分 → 物品在外（每个物品的机会只给一次，天然去重）；
- 区分 → 容量在外（每个位置重新枚举，天然生成排列）。
复杂度：O(target × n)。
易错：`if (j >= num)` 的判断不能省（否则 `dp` 出现负下标，JS 里返回 `undefined`，累加后变成 `NaN`）；`dp` 用 `Array(target+1).fill(0)`，`dp[0]=1`。

```
var combinationSum4 = function (nums, target) {
  const dp = new Array(target + 1).fill(0);
  dp[0] = 1;
  for (let j = 0; j <= target; j++) {        // 容量在外层 → 排列
    for (const num of nums) {
      if (j >= num) dp[j] += dp[j - num];
    }
  }
  return dp[target];
};
```

复杂度：O(target × n) / O(target)。要点：与 70 爬楼梯本质相同（物品是 {1,2}）。注意：这题答案可能超 32 位整数，LeetCode 题目保证结果适合 32 位——若自行测试大 target，请用 `BigInt`。
