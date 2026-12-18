// 647. 回文子串 — reference solution
var countSubstrings = function (s) {
  let count = 0;
  const expand = (l, r) => {
    while (l >= 0 && r < s.length && s[l] === s[r]) {
      count++; l--; r++;
    }
  };
  for (let i = 0; i < s.length; i++) {
    expand(i, i);       // 奇数长度
    expand(i, i + 1);   // 偶数长度
  }
  return count;
}
