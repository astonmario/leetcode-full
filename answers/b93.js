// 93. 复原 IP 地址 — reference solution
var restoreIpAddresses = function (s) {
  const res = [], path = [];
  const valid = (str) => {
    if (str.length > 3) return false;
    if (str.length > 1 && str[0] === '0') return false;   // 前导 0
    return Number(str) <= 255;
  };
  const dfs = (start) => {
    if (path.length === 4) {
      if (start === s.length) res.push(path.join('.'));
      return;
    }
    for (let i = start; i < s.length && i - start < 3; i++) {
      const seg = s.slice(start, i + 1);
      if (!valid(seg)) break;                  // 不合法就 break（后面只会更长）
      path.push(seg);
      dfs(i + 1);
      path.pop();
    }
  };
  dfs(0);
  return res;
}
