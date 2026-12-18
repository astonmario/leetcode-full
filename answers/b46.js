// 46. 全排列 — reference solution
var permute = function (nums) {
  const res = [], path = [];
  const used = new Array(nums.length).fill(false);
  const dfs = () => {
    if (path.length === nums.length) { res.push([...path]); return; }
    for (let i = 0; i < nums.length; i++) {
      if (used[i]) continue;
      used[i] = true;
      path.push(nums[i]);
      dfs();
      path.pop();
      used[i] = false;               // 回溯：与 used[i] = true 对称
    }
  };
  dfs();
  return res;
}
