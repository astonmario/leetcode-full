// 435. 无重叠区间 — reference solution
var eraseOverlapIntervals = function (intervals) {
  const arr = [...intervals].sort((a, b) => a[1] - b[1]);   // 按右端排序
  let count = 1, end = arr[0][1];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i][0] >= end) {           // 不重叠（端点相接算不重叠）
      count++;
      end = arr[i][1];
    }
  }
  return intervals.length - count;
}
