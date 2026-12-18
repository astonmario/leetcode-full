# 332. 重新安排行程

给你一份航线列表 `tickets`，其中 `tickets[i] = [fromi, toi]` 表示飞机出发和降落的机场地点。请你对该行程进行重新规划排序。
所有这些机票都属于一个从 `JFK`（肯尼迪国际机场）出发的先生，所以该行程必须从 `JFK` 开始。如果存在多种有效的行程，请你按字典序返回最小的行程组合。
例如，行程 `["JFK", "LGA"]` 与 `["JFK", "LGB"]` 相比字典序更小。假定所有机票至少存在一种合理的行程，且所有的机票必须都用一次且只能用一次。
示例
输入：tickets = [["MUC","LHR"],["JFK","MUC"],["SFO","SJC"],["LHR","SFO"]]
输出：["JFK","MUC","LHR","SFO","SJC"]
输入：tickets = [["JFK","SFO"],["JFK","ATL"],["SFO","ATL"],["ATL","JFK"],["ATL","SFO"]]
输出：["JFK","ATL","JFK","SFO","ATL","SFO"]

---

在 `solution.js` 中补全函数后运行：

```bash
node verify.js b332
```

---

## 思路讲解

这题表面是「排列组合 + 字典序」，实质是欧拉路径（一笔画）：把机场看成点、机票看成有向边，要求「每条边恰好走一次」，这正是欧拉路径的定义。
回溯解法：把每个出发地的目的地按字典序排序，然后从 `JFK` 开始 DFS，优先走字典序最小的边。第一个走完全部机票的方案就是答案，因为字典序优先保证了「第一次成功即最小」。这里必须用 `return true` 提前结束（同数独），否则会把所有路径都试一遍，超时。

```
for (let i = 0; i < next.length; i++) {
  const dest = next[i];
  next.splice(i, 1);          // 用掉这条边
  path.push(dest);
  if (back(dest)) return true;
  next.splice(i, 0, dest);    // 撤销
  path.pop();
}
```

更优解法（Hierholzer 算法）：这题在数据量大时回溯会爆炸（机票多、岔路多）。标准解法是「后序插入」的欧拉路径算法：
1. 从起点出发，每次取字典序最小的边，删掉它、走到下一个点、继续；
1. 走不动了（没有出边）就把当前点加入结果，然后回退；
1. 最后把结果反转。
为什么这样对？因为「走不动」的点一定是路径的终点，后序收集相当于从终点倒着填答案。这个算法是 O(E log E)（排序占大头），比重回溯源快得多，也是面试官期待的进阶答法。
易错：
- 回溯版忘记 `return true` → 超时；
- Hierholzer 版忘了反转结果 → 得到反向路径；
- 用 `Map<string, string[]>` 存图时，每个出发地的数组要排序，否则「字典序最小」无法保证；
- 机票可能重复（同一对 from/to 出现多次），所以要用数组存多重边，不能用 `Set`。

```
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
};
```

复杂度：`O(E log E)` / O(E)。要点：这是「后序收集 + 逆序输出」的欧拉路径写法，比「先序判断剩余边数」的版本短得多，也不会陷入死循环。原书用 `res.length === tickets.length + 1` 判断终止，本写法用「边用完自然结束」更简洁。

### 5.7 回溯专题总结

原书对回溯的总结，可以压缩成一张决策表：

## 一句话总结：回溯 = 递归 + 三层结构（宽度 for 循环、深度递归、终止收集）+ 严格对称的撤销。 会画树，就会写回溯。

## 6. 贪心专题

原书《贪心算法专题精讲》共 18 道题，难度阶梯上升、简难交错。每道题请按同一套提问自查：
1. 局部最优是什么？
1. 全局最优是什么？
1. 为什么局部最优能推出全局最优（反例为什么不存在）？
答不出这三问，说明你只是背了代码。

### 6.1 入门：局部最优直接叠加
