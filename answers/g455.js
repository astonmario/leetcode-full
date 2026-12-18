// 455. 分发饼干 — reference solution
var findContentChildren = function (g, s) {
  g.sort((a, b) => a - b);
  s.sort((a, b) => a - b);
  let index = s.length - 1;          // 从最大的饼干开始
  let count = 0;
  for (let i = g.length - 1; i >= 0; i--) {   // 胃口也从大到小
    if (index >= 0 && s[index] >= g[i]) {
      count++;
      index--;                       // 用掉一块饼干
    }
  }
  return count;
}
