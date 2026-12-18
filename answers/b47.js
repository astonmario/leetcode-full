// 47. 全排列 II — reference solution
var permuteUnique = function (nums) {
  const arr = [...nums].sort((a, b) => a - b);
  const res = [], path = [];
  const used = new Array(arr.length).fill(false);
  const dfs = () => {
    if (path.length === arr.length) { res.push([...path]); return; }
    for (let i = 0; i < arr.length; i++) {
      if (used[i]) continue;
      // 树层去重：前一个相同值未被使用，说明在本层已经用过
      if (i > 0 && arr[i] === arr[i - 1] && !used[i - 1]) continue;
      used[i] = true;
      path.push(arr[i]);
      dfs();
      path.pop();
      used[i] = false;
    }
  };
  dfs();
  return res;
}
