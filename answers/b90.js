// 90. 子集 II — reference solution
var subsetsWithDup = function (nums) {
  const arr = [...nums].sort((a, b) => a - b);
  const res = [], path = [];
  const dfs = (start) => {
    res.push([...path]);
    for (let i = start; i < arr.length; i++) {
      if (i > start && arr[i] === arr[i - 1]) continue;   // 同层去重
      path.push(arr[i]);
      dfs(i + 1);
      path.pop();
    }
  };
  dfs(0);
  return res;
}
