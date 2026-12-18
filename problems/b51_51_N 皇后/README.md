# 51. N 皇后

按照国际象棋的规则，皇后可以攻击与之处在同一行、同一列或同一斜线上的棋子。
n 皇后问题研究的是如何将 `n` 个皇后放置在 `n×n` 的棋盘上，并且使皇后彼此之间不能相互攻击。
给你一个整数 `n`，返回所有不同的 n 皇后问题的解决方案。每一种解法包含一个不同的 n 皇后问题棋子放置方案，该方案中 `'Q'` 和 `'.'` 分别代表皇后和空位。
示例
输入：n = 4
输出：[[".Q..","...Q","Q...","..Q."],["..Q.","Q...","...Q",".Q.."]]
图 5-4｜51 的冲突判定：三个集合（列、两条对角线）任一命中就换下一列。
flowchart TD
  s["尝试在第 row 行第 col 列放皇后"] --> c{"任一冲突？① 同列② ↘ 对角线③ ↙ 对角线"}
  c -->|"命中（冲突）"| bad["剪掉这条分支，试下一列"]
  c -->|"都没占用"| ok["放置，递归下一行"]
  bad --> s
  ok --> done{"row 已经到 n？"}
  done -->|"是"| res["记录一组解，回溯"]
  done -->|"否"| s

---

在 `solution.js` 中补全函数后运行：

```bash
node verify.js b51
```

---

## 思路讲解

N 皇后是「棋盘类回溯」的标准形态：按行放置，每行选一列，冲突就换列。因为是按行递归的，所以「行冲突」天然不存在，只需要在放之前检查三个方向：
1. 同列：`col[j]` 是否已占用；
1. 同主对角线：满足 `row - col` 相同的格子共线；
1. 同副对角线：满足 `row + col` 相同的格子共线。
用三个数组 O(1) 判断，比每次扫描棋盘快得多：

```
if (col[j] || diag1[row - j + (n-1)] || diag2[row + j]) continue;
```

注意 `row - j` 可能是负数，所以要加偏移 `n-1`（或 `n`），把下标映射到 `[0, 2n-2]`。
递归结构：
- 参数 `row`：当前处理到第几行，同时也是递归深度；
- 终止：`row === n`，说明 n 行都放好了，把棋盘 `board` 转成字符串数组收集；
- 单层：`for (j = 0; j < n; j++)` 枚举列，合法就放、递归、撤销。
易错：
- 收集时 `res.push(board.map(r => r.join('')))`，必须深拷贝每一行。`res.push(board.map(r => r))` 只复制了外层数组，行还是同一个数组引用，最后的棋盘会互相覆盖；
- 撤销要三件事一起做：`board[row][j] = '.'`、`col[j] = false`、两条对角线复位；
- 两个对角线的下标方向别搞反，搞反了在 `n ≤ 3` 的用例上看不出来，n=4 才暴露。
复杂度：O(n!) 级别（实际远小于 n!，因为剪枝很早就生效），空间 O(n²)（棋盘 + 三个数组）。

```
var solveNQueens = function (n) {
  const res = [];
  const cols = new Set(), diag1 = new Set(), diag2 = new Set();  // 列、主斜、副斜
  const board = Array.from({ length: n }, () => new Array(n).fill('.'));
  const dfs = (row) => {
    if (row === n) { res.push(board.map(r => r.join(''))); return; }
    for (let col = 0; col < n; col++) {
      if (cols.has(col) || diag1.has(row - col) || diag2.has(row + col)) continue;
      cols.add(col); diag1.add(row - col); diag2.add(row + col);
      board[row][col] = 'Q';
      dfs(row + 1);
      board[row][col] = '.';                        // 回溯
      cols.delete(col); diag1.delete(row - col); diag2.delete(row + col);
    }
  };
  dfs(0);
  return res;
};
```

复杂度：`O(n!)` / O(n²)。要点：`row - col` 标记主对角线（同一条上该值相同），`row + col` 标记副对角线——这个技巧值得背下来。注意：输出需要 `board.map(r => r.join(''))` 深拷贝，直接 push `board` 会是引用。
