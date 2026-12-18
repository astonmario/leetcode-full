// 332. 重新安排行程 — reference solution
var findItinerary = function (tickets) {
  const map = new Map();
  for (const [from, to] of tickets) {
    if (!map.has(from)) map.set(from, []);
    map.get(from).push(to);
  }
  for (const arr of map.values()) arr.sort().reverse();   // 降序，pop 出最小的

  const res = [];
  const dfs = (from) => {
    const dests = map.get(from);
    while (dests && dests.length) {
      const next = dests.pop();                           // 用完即删，天然防止死循环
      dfs(next);
    }
    res.push(from);                                       // 后序收集：终点先入
  };
  dfs('JFK');
  return res.reverse();                                   // 逆序得到行程
}
