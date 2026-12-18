# 416. 分割等和子集

给你一个只包含正整数的非空数组 `nums`。请判断是否可以将这个数组分割成两个子集，使得两个子集的元素和相等。
示例
输入：nums = [1,5,11,5]
输出：true
解释：数组可以分割成 [1,5,5] 和 [11]
输入：nums = [1,2,3,5]
输出：false

---

在 `solution.js` 中补全函数后运行：

```bash
node verify.js d416
```

---

## 思路讲解

第一步是问题转化，这一步比代码重要：如果能把数组分成两个和相等的子集，那么每个子集的和必然是 `sum/2`。于是问题变成「从数组里挑一些数，能不能刚好凑出 sum/2」——这是标准的 01 背包：容量是 `sum/2`，每个数的重量和价值都是它自己，问「能不能恰好装满」。
三个前置判断：
1. `sum` 是奇数 → 不可能，直接 false；
1. `sum/2` 小于数组最大值 → 不可能（那个数放不进任何一个子集）；
1. 其余情况走背包。
递推有两种写法，本质相同：

```
// 写法一：求「能装下的最大和」，最后看是否等于 target
dp[j] = Math.max(dp[j], dp[j - nums[i]] + nums[i]);
// 写法二：布尔型，直接问「能否恰好装满」
dp[j] = dp[j] || dp[j - nums[i]];
```

必须倒序遍历容量：`for (let j = target; j >= nums[i]; j--)`。正序会让同一个物品被重复使用（退化成完全背包），这是 01 背包第一条铁律。可以用一个例子自检：`nums=[1]`、`target=1`，正序时 `dp[1]` 会被算两次，得到 2 而不是 1。
一维数组的含义：`dp[j]` 表示「容量为 j 时能装下的最大价值」。因为本题价值 = 重量，所以「装满」等价于「`dp[target] === target`」。
易错：`dp` 长度是 `target + 1`；初始化全 0（不是 -Infinity，因为「不装任何东西」是合法状态）；倒序循环的下界是 `nums[i]`，写成 0 会有负数下标。

```
var canPartition = function (nums) {
  const sum = nums.reduce((s, v) => s + v, 0);
  if (sum % 2 === 1) return false;            // 奇数不可能
  const target = sum / 2;
  const dp = new Array(target + 1).fill(0);
  for (const num of nums) {
    for (let j = target; j >= num; j--) {     // 倒序
      dp[j] = Math.max(dp[j], dp[j - num] + num);
    }
  }
  return dp[target] === target;               // 恰好装满
};
```

复杂度：O(n × target) / O(target)。要点：这题是「01 背包」的入门题，关键在于识别「重量和价值相同」这个转化——说不出这个转化，面试官会认为你只是背了模板。
