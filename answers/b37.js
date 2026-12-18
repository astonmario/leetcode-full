// 37. 解数独 — reference solution
var solveSudoku = function (board) {
  const valid = (r, c, ch) => {
    for (let i = 0; i < 9; i++) {
      if (board[r][i] === ch) return false;                     // 行
      if (board[i][c] === ch) return false;                     // 列
      if (board[3 * ((r / 3) | 0) + ((i / 3) | 0)][3 * ((c / 3) | 0) + (i % 3)] === ch) return false;
    }
    return true;
  };
  const dfs = () => {
    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        if (board[r][c] !== '.') continue;
        for (let d = 1; d <= 9; d++) {
          const ch = String(d);
          if (!valid(r, c, ch)) continue;
          board[r][c] = ch;
          if (dfs()) return true;          // 找到解就一路返回，不再回溯
          board[r][c] = '.';
        }
        return false;                       // 1-9 都试过不行 → 此路不通
      }
    }
    return true;                            // 没有空格 → 完成
  };
  dfs();
  return board;
}
