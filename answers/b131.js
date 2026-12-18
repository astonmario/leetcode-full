// 131. 分割回文串 — reference solution
var partition = function (s) {
  const res = [], path = [];
  const isPal = (l, r) => {
    while (l < r) {
      if (s[l] !== s[r]) return false;
      l++; r--;
    }
    return true;
  };
  const dfs = (start) => {
    if (start === s.length) { res.push([...path]); return; }
    for (let i = start; i < s.length; i++) {
      if (!isPal(start, i)) continue;              // 剪枝：当前段不是回文
      path.push(s.slice(start, i + 1));
      dfs(i + 1);
      path.pop();
    }
  };
  dfs(0);
  return res;
}
