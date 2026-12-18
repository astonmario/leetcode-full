# 47. 全排列 II

给定一个可包含重复数字的序列 `nums`，按任意顺序返回所有不重复的全排列。
示例
输入：nums = [1,1,2]
输出：[[1,1,2],[1,2,1],[2,1,1]]
输入：nums = [1,2,3]
输出：[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]

---

在 `solution.js` 中补全函数后运行：

```bash
node verify.js b47
```

---

## 思路讲解

在 46 的基础上加去重。这里**只能用 `used` 数组版本**的去重条件，40/90 的 `i > start` 在这里不成立——因为排列每层都从 0 开始枚举，没有「本层起点」的概念。
标准写法（先排序）：

```
if (i > 0 && nums[i] === nums[i - 1] && !used[i - 1]) continue;
```

三个条件逐字解释：
1. `i > 0`：不是第一个元素，才有「前一个」可比；
1. `nums[i] === nums[i - 1]`：出现了重复值；
1. `!used[i - 1]`：前一个相同值不在当前路径上——说明它是在本层被「跳过」的，现在是树层重复，要砍。
如果 `used[i-1]` 为 `true`，说明前一个相同的数已经用过了、在路径上（比如 `[1,1,2]` 里的两个 1），此时选当前的 1 是合法的树枝**延伸，不能砍。
易错：把 `!used[i-1]` 写成 `used[i-1]` 也能跑出「正确」的答案（因为对称），但语义正好相反——它保留的是树层、砍的是树枝，某些用例下会得到不同顺序甚至漏解。面试时要能说清「我砍的是树层」，不要靠试。
另一条路：不排序、用 `Set` 对每层去重（像 491 那样）。代码更直观，但要额外 O(n) 空间，且结果的字典序不保证，面试官通常更认 `used` 版本。
复杂度：O(n × n!) 时间（最坏无重复时），空间 O(n)。

```
var permuteUnique = function (nums) {
  const arr = [...nums].sort((a, b) => a - b);
  const res = [], path = [];
  const used = new Array(arr.length).fill(false);
  const dfs = () => {
    if (path.length === arr.length) { res.push([...path]); return; }
    for (let i = 0; i < arr.length; i++) {
      if (used[i]) continue;
      // 树层去重：前一个相同值未被使用，说明在本层已经用过
      if (i > 0 && arr[i] === arr[i - 1] && !used[i - 1]) continue;
      used[i] = true;
      path.push(arr[i]);
      dfs();
      path.pop();
      used[i] = false;
    }
  };
  dfs();
  return res;
};
```

复杂度：`O(n × n!)` / O(n)。易错：`!used[i-1]` 这个取反是最容易写错的地方——它表示「`i-1` 不在当前路径上」，即两者处于同一层。

### 5.5 棋盘问题
