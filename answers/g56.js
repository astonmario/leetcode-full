// 56. 合并区间 — reference solution
var merge = function (intervals) {
  const arr = [...intervals].sort((a, b) => a[0] - b[0]);
  const res = [arr[0]];
  for (let i = 1; i < arr.length; i++) {
    const last = res[res.length - 1];
    if (arr[i][0] <= last[1]) {                 // 重叠
      last[1] = Math.max(last[1], arr[i][1]);   // 扩右端
    } else {
      res.push([...arr[i]]);
    }
  }
  return res;
}
