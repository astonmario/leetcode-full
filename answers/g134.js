// 134. 加油站 — reference solution
var canCompleteCircuit = function (gas, cost) {
  let totalSum = 0, curSum = 0, start = 0;
  for (let i = 0; i < gas.length; i++) {
    const diff = gas[i] - cost[i];
    totalSum += diff;
    curSum += diff;
    if (curSum < 0) {          // 当前起点撑不住
      start = i + 1;           // 起点后移
      curSum = 0;
    }
  }
  return totalSum < 0 ? -1 : start;
}
