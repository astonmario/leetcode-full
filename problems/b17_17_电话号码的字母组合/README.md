# 17. 电话号码的字母组合

给定一个仅包含数字 `2-9` 的字符串，返回所有它能表示的字母组合。答案可以按任意顺序返回。
数字到字母的映射与电话按键相同（2→abc，3→def，…，9→wxyz）。注意 1 不对应任何字母。
示例
输入：digits = "23"
输出：["ad","ae","af","bd","be","bf","cd","ce","cf"]
输入：digits = ""
输出：[]

---

在 `solution.js` 中补全函数后运行：

```bash
node verify.js b17
```

---

## 思路讲解

这题是「多个集合求组合」的标准形态：每个数字对应一组字母，从每个集合里各挑一个，拼成一条路径。和 77 的区别在于——每层的可选集合由「第几个数字」决定，而不是由「上一个选到哪」决定。
所以递归参数是「当前处理到第几位数字」的 `index`，而不是 `startIndex`：

```
const back = (index) => {
  if (index === digits.length) { res.push(path.join('')); return; }
  for (const ch of map[digits[index]]) {
    path.push(ch);
    back(index + 1);
    path.pop();
  }
};
```

把它和 77 对照着看，能看出一件很重要的事：`startIndex`** 解决的是「去重 / 只能往后选」，`index` 解决的是「走到第几步」**。组合、子集需要前者（避免 `[2,1]` 这种重复顺序），而「每个位置从各自的集合里选」只需要后者。
易错：
- `digits` 为空要直接返回 `[]`，不能返回 `['']`——空字符串会匹配「长度 0 已满足」，拼出一个空串，这是本题最经典的边界错误；
- `path` 是字符数组，收集时用 `path.join('')`；
- 这题不需要任何去重逻辑（每个数字的字母集合互不相同），别把 40/90 的 `i > start && nums[i] === nums[i-1]` 硬套进来。
复杂度：O(4^n × n)，n 为数字个数，每个数字最多 4 个字母。

```
var letterCombinations = function (digits) {
  if (!digits) return [];
  const map = ['', '', 'abc', 'def', 'ghi', 'jkl', 'mno', 'pqrs', 'tuv', 'wxyz'];
  const res = [], path = [];
  const dfs = (index) => {
    if (index === digits.length) { res.push(path.join('')); return; }
    const letters = map[digits[index] - '0'];
    for (const ch of letters) {
      path.push(ch);
      dfs(index + 1);
      path.pop();
    }
  };
  dfs(0);
  return res;
};
```

复杂度：`O(3^m × 4^n)` / O(长度)。易错：`digits[index] - '0'` 的字符串转数字写法在 JS 里有效（隐式转换），但更清晰的是 `Number(digits[index])`。
