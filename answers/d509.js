// 509. 斐波那契数 — reference solution
var fib = function (n) {
  if (n <= 1) return n;
  let a = 0, b = 1;                  // 滚动变量，O(1) 空间
  for (let i = 2; i <= n; i++) {
    [a, b] = [b, a + b];
  }
  return b;
}
