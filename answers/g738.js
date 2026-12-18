// 738. 单调递增的数字 — reference solution
var monotoneIncreasingDigits = function (n) {
  const s = String(n).split('').map(Number);
  let flag = s.length;                    // 从 flag 开始全置 9
  for (let i = s.length - 1; i > 0; i--) {
    if (s[i - 1] > s[i]) {
      s[i - 1] -= 1;
      flag = i;
    }
  }
  for (let i = flag; i < s.length; i++) s[i] = 9;
  return Number(s.join(''));
}
