# 1005. K 次取反后最大化的数组和

给你一个整数数组 `nums` 和一个整数 `k`，按以下方法修改该数组：
- 选择某个下标 `i` 并将 `nums[i]` 替换为 `-nums[i]`。
重复这个过程恰好 `k` 次。你可以多次选择同一个下标 `i`。
以这种方式修改数组后，返回数组可能的最大和。
示例
输入：nums = [4,2,3]，k = 1
输出：5
输入：nums = [3,-1,0,2]，k = 3
输出：6
输入：nums = [2,-3,-1,5,-4]，k = 2
输出：13

---

在 `solution.js` 中补全函数后运行：

```bash
node verify.js g1005
```

---

## 思路讲解

贪心分两步，都要想到：
第一步：优先把负数变成正数，且按绝对值从大到小改。 因为取反一个负数相当于「赚了 2×|x|」，绝对值越大赚得越多。所以先按绝对值降序排序（或直接把负数挑出来按从小到大处理），把 `k` 次机会用在最「值钱」的负数上。
第二步：如果改完所有负数还有剩余的 k，就把它花在绝对值最小的那个数上。 此时数组已经全非负，再取反只会亏，所以要亏得最少。如果剩余次数是偶数，来回取反同一个数等于没变，直接返回总和；如果是奇数，就把最小的那个数再取反一次（总和减去 `2×最小值`）。

```
nums.sort((a,b) => Math.abs(b) - Math.abs(a));   // 按绝对值降序
for (const i in nums) { if (k && nums[i] < 0) { nums[i] = -nums[i]; k--; } }
if (k % 2 === 1) nums[nums.length - 1] = -nums[nums.length - 1];  // 最小绝对值在末尾
return nums.reduce((a,b) => a+b, 0);
```

为什么按绝对值排序而不是按大小排序：按大小排序后负数集中在前，也能处理第一步；但第二步要「绝对值最小的数」，按绝对值排序一次就能让它在末尾，省去第二次查找。这是本题最省事的写法。
易错：`for (const i in nums)` 拿到的是字符串下标，`nums[i]` 能用但 `nums[i] < 0` 比较时会有隐式转换，建议用普通 `for` 循环；另外 `k` 用完后要立刻停止消耗，不要写成「遍历完所有元素才停」。

```
var largestSumAfterKNegations = function (nums, k) {
  const arr = [...nums].sort((a, b) => a - b);
  // 先把负数尽量取反（按绝对值从大到小）
  for (let i = 0; i < arr.length && k > 0; i++) {
    if (arr[i] < 0) { arr[i] = -arr[i]; k--; }
    else break;
  }
  // 剩余次数用在最小值上
  if (k > 0 && k % 2 === 1) {
    let minIdx = 0;
    for (let i = 1; i < arr.length; i++) if (arr[i] < arr[minIdx]) minIdx = i;
    arr[minIdx] = -arr[minIdx];
  }
  return arr.reduce((s, v) => s + v, 0);
};
```

复杂度：O(n log n) / O(n)。易错：取反负数后数组不再有序，剩余次数要重新找最小值。

### 6.3 两个维度的贪心
