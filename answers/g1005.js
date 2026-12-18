// 1005. K 次取反后最大化的数组和 — reference solution
var largestSumAfterKNegations = function (nums, k) {
  const arr = [...nums].sort((a, b) => a - b);
  // 先把负数尽量取反（按绝对值从大到小）
  for (let i = 0; i < arr.length && k > 0; i++) {
    if (arr[i] < 0) { arr[i] = -arr[i]; k--; }
    else break;
  }
  // 剩余次数用在最小值上
  if (k > 0 && k % 2 === 1) {
    let minIdx = 0;
    for (let i = 1; i < arr.length; i++) if (arr[i] < arr[minIdx]) minIdx = i;
    arr[minIdx] = -arr[minIdx];
  }
  return arr.reduce((s, v) => s + v, 0);
}
