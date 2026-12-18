// 135. 分发糖果 — reference solution
var candy = function (ratings) {
  const n = ratings.length;
  const left = new Array(n).fill(1);
  for (let i = 1; i < n; i++) {
    if (ratings[i] > ratings[i - 1]) left[i] = left[i - 1] + 1;
  }
  const right = new Array(n).fill(1);
  for (let i = n - 2; i >= 0; i--) {
    if (ratings[i] > ratings[i + 1]) right[i] = right[i + 1] + 1;
  }
  let sum = 0;
  for (let i = 0; i < n; i++) sum += Math.max(left[i], right[i]);   // 取最大
  return sum;
}
