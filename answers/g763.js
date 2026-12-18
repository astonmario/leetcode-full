// 763. 划分字母区间 — reference solution
var partitionLabels = function (s) {
  const last = new Map();
  for (let i = 0; i < s.length; i++) last.set(s[i], i);   // 每个字母最后位置
  const res = [];
  let start = 0, end = 0;
  for (let i = 0; i < s.length; i++) {
    end = Math.max(end, last.get(s[i]));   // 扩张右边界
    if (i === end) {                       // 到达边界，切一刀
      res.push(end - start + 1);
      start = end + 1;
    }
  }
  return res;
}
