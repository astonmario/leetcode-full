// 51. N 皇后 — reference solution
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
}
