# 55. 跳跃游戏

给你一个非负整数数组 `nums`，你最初位于数组的第一个下标。数组中的每个元素代表你在该位置可以跳跃的最大长度。
判断你是否能够到达最后一个下标，如果可以，返回 `true`；否则返回 `false`。
示例
输入：nums = [2,3,1,1,4]
输出：true
解释：可以先跳 1 步到下标 1，再跳 3 步到最后一个下标
输入：nums = [3,2,1,0,4]
输出：false
图 6-1｜55 的覆盖范围：只维护一个 `cover`，`i` 走不出 `cover` 就说明卡住了。
flowchart TD
  a["cover = 0，i = 0"] --> b{"i ≤ cover？"}
  b -->|"是"| c["cover = max(cover, i + nums[i])"]
  c --> d{"cover ≥ 末尾下标？"}
  d -->|"是"| ok["能到达终点"]
  d -->|"否"| e["i++"]
  e --> b
  b -->|"否：i 已经超过覆盖范围"| fail["卡住了，永远到不了终点"]

---

在 `solution.js` 中补全函数后运行：

```bash
node verify.js g55
```

---

## 思路讲解

不要被「跳几步」迷惑，这题真正要求的是「可达范围能不能覆盖到终点」。所以不需要关心具体每一步跳多少，只需要维护一个变量 `cover`：当前能到达的最远下标。

```
let cover = 0;
for (let i = 0; i <= cover; i++) {     // 只在可达范围内遍历
  cover = Math.max(cover, i + nums[i]);
  if (cover >= nums.length - 1) return true;
}
return false;
```

两个关键点：
1. **循环条件是 `i <= cover` 而不是 `i < nums.length`。一旦 `i` 超过 `cover`，说明当前位置根本走不到，后面的都不用看了——这正是第二个示例 `[3,2,1,0,4]` 的情况：走到下标 3 后 `cover` 还是 3，出不了这个圈。
1. `cover` 从不回退**，只取最大值。因为「能到的最远处」是一个单调不减的量，不需要考虑回头。
为什么这是贪心：每一步都取「当前能覆盖的最大范围」，不做具体跳跃决策，最后看范围能不能到终点。局部最优（扩到最远）叠加起来就是全局最优（能否到达），因为范围越大，能选择的跳法只会更多。
易错：把 `i <= cover` 写成 `i < nums.length` 再在循环里判断 `if (i > cover) return false` 也可以，但更容易写漏；另外 `nums.length === 1` 时直接为真（已在终点），上面的写法天然覆盖。

```
var canJump = function (nums) {
  let cover = 0;
  for (let i = 0; i <= cover; i++) {        // i 必须在覆盖范围内
    cover = Math.max(cover, i + nums[i]);
    if (cover >= nums.length - 1) return true;
  }
  return false;
};
```

复杂度：O(n) / O(1)。易错：循环条件写成 `i < nums.length` 就失去了「覆盖」的含义。
