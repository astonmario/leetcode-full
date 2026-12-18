// 452. 用最少数量的箭引爆气球 — reference solution
var findMinArrowShots = function (points) {
  const arr = [...points].sort((a, b) => a[0] - b[0]);
  let count = 1, end = arr[0][1];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i][0] > end) {           // 没有交集，需要新箭
      count++;
      end = arr[i][1];
    } else {
      end = Math.min(end, arr[i][1]); // 收缩公共右端
    }
  }
  return count;
}
