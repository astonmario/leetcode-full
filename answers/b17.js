// 17. 电话号码的字母组合 — reference solution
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
}
