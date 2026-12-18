// 406. 根据身高重建队列 — reference solution
var reconstructQueue = function (people) {
  const arr = [...people].sort((a, b) => b[0] - a[0] || a[1] - b[1]);
  const queue = [];
  for (const p of arr) queue.splice(p[1], 0, p);   // 插入到第 k 位
  return queue;
}
