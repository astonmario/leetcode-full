# 53. 最大子数组和（DP 视角）

给你一个整数数组 `nums`，请你找出一个具有最大和的连续子数组（子数组最少包含一个元素），返回其最大和。
示例
输入：nums = [-2,1,-3,4,-1,2,1,-5,4]
输出：6
解释：连续子数组 [4,-1,2,1] 的和最大，为 6

---

在 `solution.js` 中补全函数后运行：

```bash
node verify.js d53
```

---

## 思路讲解

同一个题在贪心专题（§6.1.3）出现过，这里从 DP 角度再看一遍，能看清两者的等价关系。
DP 定义：`dp[i]` 表示「以 `nums[i]` 结尾的最大子数组和」。转移只有两种选择：

```
dp[i] = Math.max(dp[i-1] + nums[i], nums[i]);
```

读法：要么接在前一段后面（`dp[i-1] + nums[i]`），要么从当前元素重新开始（`nums[i]`）。`dp[i-1] < 0`** 时第二种更优，这正好对应贪心版的「当前和变负就归零」**。
答案是 `Math.max(...dp)`，不是 `dp[n-1]`。
为什么必须「以 i 结尾」：如果定义成「前 i 个元素的最大子数组和」，转移时需要判断「第 i 个元素是否在答案里」，反而要多一个状态。把「结尾」定死，答案就变成「所有结尾里取最大」，这是子数组类问题的通用处理。
空间优化：只依赖 `dp[i-1]`，一个变量滚动即可，代码退化成 Kadane 算法：

```
let cur = nums[0], max = nums[0];
for (let i = 1; i < nums.length; i++) {
  cur = Math.max(cur + nums[i], nums[i]);
  max = Math.max(max, cur);
}
```

易错：`cur`/`max` 初值取 `nums[0]` 而不是 0（全负数用例）；不要先判断 `cur < 0` 再更新 `max`（会漏掉全负的答案）。

```
var maxSubArray = function (nums) {
  let prev = nums[0], res = nums[0];
  for (let i = 1; i < nums.length; i++) {
    prev = Math.max(nums[i], prev + nums[i]);   // 要么接着累，要么重新开始
    res = Math.max(res, prev);
  }
  return res;
};
```

复杂度：O(n) / O(1)。对比贪心：§6.1.3 的「累加为负就清零」与这里 `max(nums[i], prev+nums[i])` 是同一件事的两种表述。
