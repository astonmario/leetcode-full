// Auto-generated metadata
module.exports = {
  "102": {
    "key": "102",
    "chapter": "tree",
    "num": "102",
    "name": "二叉树的层序遍历",
    "fn": "levelOrder",
    "params": [
      "root"
    ],
    "types": [
      "tree"
    ],
    "returns": "array",
    "compare": "exact",
    "statement": "给你二叉树的根节点 `root`，返回其节点值的层序遍历（即逐层地，从左到右访问所有节点）。\n示例\n输入：root = [3,9,20,null,null,15,7]\n输出：[[3],[9,20],[15,7]]",
    "complexity": "时间 O(n)，空间 O(n)（队列最宽时为一层的节点数）。易错：`size` 必须在进入 `for` 之前固定，否则会边遍历边把下一层的节点算进来。"
  },
  "107": {
    "key": "107",
    "chapter": "tree",
    "num": "107",
    "name": "二叉树的层次遍历 II",
    "fn": "levelOrderBottom",
    "params": [
      "root"
    ],
    "types": [
      "tree"
    ],
    "returns": "array",
    "compare": "exact",
    "statement": "给你二叉树的根节点 `root`，返回其节点值自底向上的层序遍历：先输出最底层，再往上，层内仍然从左到右。\n示例\n输入：root = [3,9,20,null,null,15,7]\n输出：[[15,7],[9,20],[3]]",
    "complexity": "O(n) / O(n)。"
  },
  "199": {
    "key": "199",
    "chapter": "tree",
    "num": "199",
    "name": "二叉树的右视图",
    "fn": "rightSideView",
    "params": [
      "root"
    ],
    "types": [
      "tree"
    ],
    "returns": "array",
    "compare": "exact",
    "statement": "给定一棵二叉树的根节点 `root`，想象自己站在它的右侧，按照从顶部到底部的顺序，返回从右侧所能看到的节点值（也就是每一层最右边的那一个）。\n示例\n输入：root = [1,2,3,null,5,null,4]\n输出：[1,3,4]",
    "complexity": "O(n) / O(n)。"
  },
  "637": {
    "key": "637",
    "chapter": "tree",
    "num": "637",
    "name": "二叉树的层平均值",
    "fn": "averageOfLevels",
    "params": [
      "root"
    ],
    "types": [
      "tree"
    ],
    "returns": "array",
    "compare": "exact",
    "statement": "给定一个非空二叉树的根节点 `root`，以数组的形式返回每一层节点值的平均值。与标准答案误差在 `10^-5` 以内的结果都视为正确。\n示例\n输入：root = [3,9,20,null,null,15,7]\n输出：[3.00000,14.50000,11.00000]\n解释：第 0 层平均值为 3，第 1 层为 (9+20)/2 = 14.5，第 2 层为 (15+7)/2 = 11",
    "complexity": "O(n) / O(n)。易错：题目保证节点值范围不会超 `Number` 精度，但若做「层求和」的变形题，注意 `2^53` 上限。"
  },
  "429": {
    "key": "429",
    "chapter": "tree",
    "num": "429",
    "name": "N 叉树的层序遍历",
    "fn": "levelOrder",
    "params": [
      "root"
    ],
    "types": [
      "nary"
    ],
    "returns": "array",
    "compare": "exact",
    "statement": "给定一棵 N 叉树的根节点 `root`，返回其节点值的层序遍历（即从左到右，逐层遍历）。N 叉树的每个节点用一个数组 `children` 存放所有子节点。\n示例\n输入：root = [1,null,3,2,4,null,5,6]\n输出：[[1],[3,2,4],[5,6]]",
    "complexity": "O(n) / O(n)。前端关联：DOM 就是 N 叉树，这个模板可以直接用来做「按层遍历 DOM」。"
  },
  "515": {
    "key": "515",
    "chapter": "tree",
    "num": "515",
    "name": "在每个树行中找最大值",
    "fn": "largestValues",
    "params": [
      "root"
    ],
    "types": [
      "tree"
    ],
    "returns": "array",
    "compare": "exact",
    "statement": "给定一棵二叉树的根节点 `root`，请找出该树中每一层的最大节点值，以数组形式返回。\n示例\n输入：root = [1,3,2,5,3,null,9]\n输出：[1,3,9]",
    "complexity": "O(n) / O(n)。易错：初始化用 `0` 会在全负数树上出错。"
  },
  "116": {
    "key": "116",
    "chapter": "tree",
    "num": "116",
    "name": "填充每个节点的下一个右侧节点指针",
    "fn": "connect",
    "params": [
      "root"
    ],
    "types": [
      "tree"
    ],
    "returns": "treeWithNext",
    "compare": "exact",
    "statement": "给定一棵完美二叉树（所有叶子在同一层，每个父节点都有两个子节点），其所有叶子节点都在同一层，每个父节点都有两个子节点。填充它的每个 `next` 指针，让这个指针指向其下一个右侧节点；如果找不到下一个右侧节点，则将 `next` 指针设置为 `NULL`。初始状态下，所有 `next` 指针都被设置为 `NULL`。\n进阶：你只能使用常量级额外空间（递归栈不算）。\n示例\n输入：root = [1,2,3,4,5,6,7]\n输出：[1,#,2,3,#,4,5,6,7,#]\n解释：#'表示 NULL，第 0 层 1 → NULL，第 1 层 2→3→NULL，第 2 层 4→5→6→7→NULL",
    "complexity": "层序 O(n)/O(n)；O(1) 版 O(n)/O(1)。"
  },
  "117": {
    "key": "117",
    "chapter": "tree",
    "num": "117",
    "name": "填充每个节点的下一个右侧节点指针 II",
    "fn": "connect",
    "params": [
      "root"
    ],
    "types": [
      "tree"
    ],
    "returns": "treeWithNext",
    "compare": "exact",
    "statement": "给定一棵二叉树（不保证是完美二叉树），填充它的每个 `next` 指针，指向其下一个右侧节点；找不到则设为 `NULL`。\n进阶：只能使用常量级额外空间。\n示例\n输入：root = [1,2,3,4,5,null,7]\n输出：[1,#,2,3,#,4,5,7,#]",
    "complexity": "O(n) / O(1)。易错：`cur = dummy.next` 若为 `null` 循环结束——这正是终止条件，不要写成 `while (dummy.next)`。"
  },
  "101": {
    "key": "101",
    "chapter": "tree",
    "num": "101",
    "name": "对称二叉树",
    "fn": "isSymmetric",
    "params": [
      "root"
    ],
    "types": [
      "tree"
    ],
    "returns": "boolean",
    "compare": "exact",
    "statement": "给你一个二叉树的根节点 `root`，检查它是否轴对称（即围绕中心轴镜像对称）。\n示例\n输入：root = [1,2,2,3,4,4,3]\n输出：true\n输入：root = [1,2,2,null,3,null,3]\n输出：false\n图 4-2｜101 的镜像关系：外侧配外侧、内侧配内侧——「左子树的左」要和「右子树的右」比。\nflowchart TD\n  r((\"1\")) --> l((\"2\"))\n  r --> rr((\"2\"))\n  l --> l1((\"3 外侧\"))\n  l --> l2((\"4 内侧\"))\n  rr --> r1((\"4 外侧\"))\n  rr --> r2((\"3 内侧\"))",
    "complexity": "O(n) / O(h)。易错：写成 `compare(a.left, b.left)` 就变成了「判断两棵树是否相同」。"
  },
  "104": {
    "key": "104",
    "chapter": "tree",
    "num": "104",
    "name": "二叉树的最大深度",
    "fn": "maxDepth",
    "params": [
      "root"
    ],
    "types": [
      "tree"
    ],
    "returns": "number",
    "compare": "exact",
    "statement": "给定一个二叉树的根节点 `root`，返回它的最大深度（从根节点到最远叶子节点的最长路径上的节点数）。\n示例\n输入：root = [3,9,20,null,null,15,7]\n输出：3",
    "complexity": "O(n) / O(h)（递归栈）。要点：深度是「从根到叶子经过的节点数」，根节点算 1 层，所以空树返回 0。"
  },
  "559": {
    "key": "559",
    "chapter": "tree",
    "num": "559",
    "name": "N 叉树的最大深度",
    "fn": "maxDepth",
    "params": [
      "root"
    ],
    "types": [
      "nary"
    ],
    "returns": "number",
    "compare": "exact",
    "statement": "给定一棵 N 叉树，找到其最大深度。最大深度是指从根节点到最远叶子节点的最长路径上的节点总数。N 叉树输入按层序遍历序列化，每个节点的子节点数量不定。\n示例\n输入：root = [1,null,3,2,4,null,5,6]\n输出：3",
    "complexity": "O(n) / O(h)。"
  },
  "111": {
    "key": "111",
    "chapter": "tree",
    "num": "111",
    "name": "二叉树的最小深度",
    "fn": "minDepth",
    "params": [
      "root"
    ],
    "types": [
      "tree"
    ],
    "returns": "number",
    "compare": "exact",
    "statement": "给定一个二叉树，找出其最小深度。最小深度是从根节点到最近叶子节点的最短路径上的节点数。\n说明：叶子节点是指没有子节点的节点。\n示例\n输入：root = [3,9,20,null,null,15,7]\n输出：2\n输入：root = [2,null,3,null,4,null,5,null,6]\n输出：5",
    "complexity": "O(n) / O(h)。易错：这是「求最值类」题目里唯一必须分类讨论的，面试高频陷阱。迭代法用层序，遇到第一个叶子就返回当前层数，效率更好。"
  },
  "222": {
    "key": "222",
    "chapter": "tree",
    "num": "222",
    "name": "完全二叉树的节点个数",
    "fn": "countNodes",
    "params": [
      "root"
    ],
    "types": [
      "tree"
    ],
    "returns": "number",
    "compare": "exact",
    "statement": "给你一棵完全二叉树的根节点 `root`，求出该树的节点个数。\n完全二叉树的定义：除最底层外，其余各层节点数都达到最大值，且最底层的节点全部集中在最左边。\n示例\n输入：root = [1,2,3,4,5,6]\n输出：6",
    "complexity": "O(log² n) / O(log n)（递归栈深度）。"
  },
  "110": {
    "key": "110",
    "chapter": "tree",
    "num": "110",
    "name": "平衡二叉树",
    "fn": "isBalanced",
    "params": [
      "root"
    ],
    "types": [
      "tree"
    ],
    "returns": "boolean",
    "compare": "exact",
    "statement": "给定一个二叉树，判断它是否是高度平衡的：每个节点的左右两个子树的高度差的绝对值不超过 1。\n示例\n输入：root = [3,9,20,null,null,15,7]\n输出：true\n输入：root = [1,2,2,3,3,null,null,4,4]\n输出：false\n图 4-3｜110 的 −1 短路：一旦某棵子树不平衡，高度不再往上算，直接一路返回 −1。\nflowchart BT\n  a1[\"叶子：高度 1\"] --> a2[\"父：左 1 右 1，差 0，高度 2\"]\n  a2 --> a3[\"根：左 2 右 1，差 1，高度 3\"]\n  a3 --> a4[\"返回高度 3：平衡\"]\n  b1[\"某子树不平衡：直接返回 -1\"] --> b2[\"父收到 -1：不再算高度，立刻返回 -1\"]\n  b2 --> b3[\"根收到 -1：结论不平衡（无需遍历完整棵树）\"]",
    "complexity": "O(n) / O(h)。易错：返回值同时承担「高度」和「是否平衡」两个语义，用 `-1` 表示后者是这类题的经典技巧。"
  },
  "257": {
    "key": "257",
    "chapter": "tree",
    "num": "257",
    "name": "二叉树的所有路径",
    "fn": "binaryTreePaths",
    "params": [
      "root"
    ],
    "types": [
      "tree"
    ],
    "returns": "array",
    "compare": "unordered",
    "statement": "给你一个二叉树的根节点 `root`，按任意顺序返回所有从根节点到叶子节点的路径。叶子节点是指没有子节点的节点。路径格式为 `\"1->2->5\"` 这样的字符串。\n示例\n输入：root = [1,2,3,null,5]\n输出：[\"1->2->5\",\"1->3\"]",
    "complexity": "O(n²)（字符串拼接）/ O(h)。易错：忘记 `path.pop()` 会导致不同分支互相污染；`join` 要在收集时做，别存数组引用。"
  },
  "404": {
    "key": "404",
    "chapter": "tree",
    "num": "404",
    "name": "左叶子之和",
    "fn": "sumOfLeftLeaves",
    "params": [
      "root"
    ],
    "types": [
      "tree"
    ],
    "returns": "number",
    "compare": "exact",
    "statement": "给定二叉树的根节点 `root`，返回所有左叶子之和。\n左叶子的定义：如果某个节点是其父节点的左孩子，且它本身没有子节点，那么它是一个左叶子。\n示例\n输入：root = [3,9,20,null,null,15,7]\n输出：24\n解释：左叶子是 9 和 15，和为 24",
    "complexity": "O(n) / O(h)。易错：把「左子树的所有叶子之和」当答案（会算进右叶子）。"
  },
  "513": {
    "key": "513",
    "chapter": "tree",
    "num": "513",
    "name": "找树左下角的值",
    "fn": "findBottomLeftValue",
    "params": [
      "root"
    ],
    "types": [
      "tree"
    ],
    "returns": "number",
    "compare": "exact",
    "statement": "给定一个二叉树的根节点 `root`，请找出该二叉树最底层最左边节点的值。假设二叉树中至少有一个节点。\n示例\n输入：root = [2,1,3]\n输出：1\n输入：root = [1,2,3,4,null,5,6,null,null,7]\n输出：7",
    "complexity": "O(n) / O(n) 或 O(h)。易错：DFS 版用 `>` 而不是 `>=`，否则会被同层右侧节点覆盖。"
  },
  "112": {
    "key": "112",
    "chapter": "tree",
    "num": "112",
    "name": "路径总和",
    "fn": "hasPathSum",
    "params": [
      "root",
      "targetSum"
    ],
    "types": [
      "tree",
      "number"
    ],
    "returns": "boolean",
    "compare": "exact",
    "statement": "给你二叉树的根节点 `root` 和一个表示目标和的整数 `targetSum`。判断该树中是否存在根节点到叶子节点的路径，这条路径上所有节点值相加等于目标和。如果存在返回 `true`，否则返回 `false`。\n示例\n输入：root = [5,4,8,11,null,13,4,7,2,null,null,null,1]，targetSum = 22\n输出：true\n输入：root = [1,2,3]，targetSum = 5\n输出：false",
    "complexity": "O(n) / O(h)。易错：空树直接返回 `false`（不能返回 `targetSum === 0`）。"
  },
  "113": {
    "key": "113",
    "chapter": "tree",
    "num": "113",
    "name": "路径总和 II",
    "fn": "pathSum",
    "params": [
      "root",
      "targetSum"
    ],
    "types": [
      "tree",
      "number"
    ],
    "returns": "array",
    "compare": "unordered",
    "statement": "给你二叉树的根节点 `root` 和一个整数目标和 `targetSum`，找出所有从根节点到叶子节点路径总和等于给定目标和的路径，返回这些路径的列表。\n示例\n输入：root = [5,4,8,11,null,13,4,7,2,null,null,5,1]，targetSum = 22\n输出：[[5,4,11,2],[5,8,4,5]]",
    "complexity": "O(n²)（最坏每层都拷贝）/ O(h)。易错：`res.push(path)` 不拷贝 → 结果全空。"
  },
  "226": {
    "key": "226",
    "chapter": "tree",
    "num": "226",
    "name": "翻转二叉树",
    "fn": "invertTree",
    "params": [
      "root"
    ],
    "types": [
      "tree"
    ],
    "returns": "tree",
    "compare": "exact",
    "statement": "给你一棵二叉树的根节点 `root`，翻转这棵二叉树（左右互换），并返回其根节点。\n示例\n输入：root = [4,2,7,1,3,6,9]\n输出：[4,7,2,9,6,3,1]\n图 4-4｜226 翻转前：`[4,2,7,1,3,6,9]`。\nflowchart TD\n  a4((\"4\")) --> a2((\"2\"))\n  a4 --> a7((\"7\"))\n  a2 --> a1((\"1\"))\n  a2 --> a3((\"3\"))\n  a7 --> a6((\"6\"))\n  a7 --> a9((\"9\"))\n图 4-5｜226 翻转后：`[4,7,2,9,6,3,1]`——每个节点都交换左右孩子，整棵树成为镜像。\nflowchart TD\n  b4((\"4\")) --> b7((\"7\"))\n  b4 --> b2((\"2\"))\n  b7 --> b9((\"9\"))\n  b7 --> b6((\"6\"))\n  b2 --> b3((\"3\"))\n  b2 --> b1((\"1\"))",
    "complexity": "O(n) / O(h)。易错：中序写法在两个递归之间交换，会把子树翻回去。"
  },
  "106": {
    "key": "106",
    "chapter": "tree",
    "num": "106",
    "name": "从中序与后序遍历序列构造二叉树",
    "fn": "buildTree",
    "params": [
      "inorder",
      "postorder"
    ],
    "types": [
      "array",
      "array"
    ],
    "returns": "tree",
    "compare": "exact",
    "statement": "给定两个整数数组 `inorder` 和 `postorder`，其中 `inorder` 是二叉树的中序遍历，`postorder` 是同一棵树的后序遍历，请构造并返回这棵二叉树。`inorder` 和 `postorder` 中均无重复元素。\n示例\n输入：inorder = [9,3,15,20,7]，postorder = [9,15,7,20,3]\n输出：[3,9,20,null,null,15,7]",
    "complexity": "O(n) / O(n)。易错：① 必须先递归右子树再左子树（后序倒序的必然结果）；② 每次 `slice` 数组会退化成 O(n²)，用下标边界代替。"
  },
  "105": {
    "key": "105",
    "chapter": "tree",
    "num": "105",
    "name": "从前序与中序遍历序列构造二叉树",
    "fn": "buildTree",
    "params": [
      "preorder",
      "inorder"
    ],
    "types": [
      "array",
      "array"
    ],
    "returns": "tree",
    "compare": "exact",
    "statement": "给定两个整数数组 `preorder` 和 `inorder`，其中 `preorder` 是二叉树的先序遍历，`inorder` 是同一棵树的中序遍历，请构造并返回这棵二叉树。`preorder` 和 `inorder` 中均无重复元素。\n示例\n输入：preorder = [3,9,20,15,7]，inorder = [9,3,15,20,7]\n输出：[3,9,20,null,null,15,7]\n图 4-6｜105 的切分：前序第一个元素定根，拿根去中序里切出左右区间，再递归。\nflowchart TD\n  pre[\"preorder = [3, 9, 20, 15, 7]\"] --> root[\"根 = preorder[0] = 3\"]\n  ino[\"inorder = [9, 3, 15, 20, 7]\"] --> find[\"在中序里找 3：左边 [9]，右边 [15,20,7]\"]\n  root --> find\n  find --> left[\"左子树：pre [9] + in [9]\"]\n  find --> right[\"右子树：pre [20,15,7] + in [15,20,7]\"]\n  left --> l1[\"递归到底 → 叶子 9\"]\n  right --> r1[\"根 = 20，继续切分\"]",
    "complexity": "O(n) / O(n)。对比记忆：后序+中序 → 先建右；前序+中序 → 先建左。"
  },
  "654": {
    "key": "654",
    "chapter": "tree",
    "num": "654",
    "name": "最大二叉树",
    "fn": "constructMaximumBinaryTree",
    "params": [
      "nums"
    ],
    "types": [
      "array"
    ],
    "returns": "tree",
    "compare": "exact",
    "statement": "给定一个不重复的整数数组 `nums`，用它构造一棵最大二叉树：\n- 创建根节点，值为 `nums` 中的最大值；\n- 递归地在最大值左边的子数组上构造左子树；\n- 递归地在最大值右边的子数组上构造右子树。\n示例\n输入：nums = [3,2,1,6,0,5]\n输出：[6,3,5,null,2,0,null,null,1]",
    "complexity": "每次找最大值 O(n)，最坏（数组递增时树退化成链）总 O(n²)。如果面试官追问优化，思路是用单调栈：从左到右维护一个递减栈，遇到更大值就把它左边的节点作为左孩子挂上，整体 O(n)。不过这道题在面试里通常只要求朴素递归，能手写出来 + 说清最坏情况就够了。"
  },
  "617": {
    "key": "617",
    "chapter": "tree",
    "num": "617",
    "name": "合并二叉树",
    "fn": "mergeTrees",
    "params": [
      "root1",
      "root2"
    ],
    "types": [
      "tree",
      "tree"
    ],
    "returns": "tree",
    "compare": "exact",
    "statement": "给你两棵二叉树 `root1` 和 `root2`。想象一下，当你将其中一棵覆盖到另一棵之上时，两棵树上的一些节点将会重叠（而另一些不会）。你需要将这两棵树合并成一棵新二叉树：重叠的节点值相加，否则不为 `NULL` 的节点将直接作为新二叉树的节点。返回合并后的二叉树。\n示例\n输入：root1 = [1,3,2,5]，root2 = [2,1,3,null,4,null,7]\n输出：[3,4,5,5,4,null,7]",
    "complexity": "O(min(n, m)) / O(h)。要点：`if (!root1) return root2` 这一句同时处理了「空」和「不重叠」两种情况，是全题最巧的地方。"
  },
  "700": {
    "key": "700",
    "chapter": "tree",
    "num": "700",
    "name": "二叉搜索树中的搜索",
    "fn": "searchBST",
    "params": [
      "root",
      "val"
    ],
    "types": [
      "tree",
      "number"
    ],
    "returns": "tree",
    "compare": "exact",
    "statement": "给定二叉搜索树（BST）的根节点 `root` 和一个整数值 `val`。你需要在 BST 中找到节点值等于 `val` 的节点，返回以该节点为根的子树；如果节点不存在，返回 `null`。\n示例\n输入：root = [4,2,7,1,3]，val = 2\n输出：[2,1,3]",
    "complexity": "O(h) / O(1)。要点：递归版只是把 `while` 换成 return 调用，面试写迭代更稳（不怕深树栈溢出）。"
  },
  "98": {
    "key": "98",
    "chapter": "tree",
    "num": "98",
    "name": "验证二叉搜索树",
    "fn": "isValidBST",
    "params": [
      "root"
    ],
    "types": [
      "tree"
    ],
    "returns": "boolean",
    "compare": "exact",
    "statement": "给你一个二叉树的根节点 `root`，判断它是否是一个有效的二叉搜索树。\n有效 BST 的定义：节点的左子树只包含严格小于当前节点的数，右子树只包含严格大于当前节点的数，且左右子树本身也必须是 BST。\n示例\n输入：root = [2,1,3]\n输出：true\n输入：root = [5,1,4,null,null,3,6]\n输出：false\n解释：根节点是 5，但右子树的节点 4 小于 5",
    "complexity": "O(n) / O(h)。易错：`-Infinity` 是安全的极值哨兵；若用 `-2**31` 会漏掉更小的节点值。"
  },
  "530": {
    "key": "530",
    "chapter": "tree",
    "num": "530",
    "name": "二叉搜索树的最小绝对差",
    "fn": "getMinimumDifference",
    "params": [
      "root"
    ],
    "types": [
      "tree"
    ],
    "returns": "number",
    "compare": "exact",
    "statement": "给你一个二叉搜索树的根节点 `root`，返回树中任意两不同节点值之间的最小差值。差值是一个正数，其数值等于两值之差的绝对值。\n示例\n输入：root = [4,2,6,1,3]\n输出：1",
    "complexity": "O(n) / O(h)。"
  },
  "501": {
    "key": "501",
    "chapter": "tree",
    "num": "501",
    "name": "二叉搜索树中的众数",
    "fn": "findMode",
    "params": [
      "root"
    ],
    "types": [
      "tree"
    ],
    "returns": "array",
    "compare": "unordered",
    "statement": "给你一个含重复值的二叉搜索树的根节点 `root`，找出并返回其中的所有众数（出现次数最多的元素）。如果树中有不止一个众数，可以按任意顺序返回。\n示例\n输入：root = [1,null,2,2]\n输出：[2]\n输入：root = [0]\n输出：[0]",
    "complexity": "O(n) / O(h)。易错：`res` 清空用 `res.length = 0`（`res = []` 会切断闭包引用）。"
  },
  "236": {
    "key": "236",
    "chapter": "tree",
    "num": "236",
    "name": "二叉树的最近公共祖先",
    "fn": "lowestCommonAncestor",
    "params": [
      "root",
      "p",
      "q"
    ],
    "types": [
      "tree",
      "nodeRef",
      "nodeRef"
    ],
    "returns": "node",
    "compare": "exact",
    "statement": "给定一个二叉树，找到该树中两个指定节点 `p`、`q` 的最近公共祖先（LCA）。\n最近公共祖先的定义：对于有根树 T 的两个节点 p、q，最近公共祖先表示为一个节点 x，满足 x 是 p、q 的祖先且 x 的深度尽可能大（一个节点也可以是它自己的祖先）。\n示例\n输入：root = [3,5,1,6,2,0,8,null,null,7,4]，p = 5，q = 1\n输出：3\n解释：节点 5 和节点 1 的最近公共祖先是节点 3\n图 4-7｜236 的三种情形：左右都找到 → 当前节点就是答案；只找到一边 → 往上继续传。\nflowchart TD\n  s[\"在 root 的左右子树里找 p、q\"] --> c1{\"左右子树都找到了？\"}\n  c1 -->|\"是\"| a1[\"root 就是最近公共祖先\"]\n  c1 -->|\"否\"| c2{\"只有一边找到？\"}\n  c2 -->|\"是\"| a2[\"返回找到的那一边（另一边是 null）\"]\n  c2 -->|\"都没找到\"| a3[\"返回 null\"]\n  s --> c3{\"root 本身就是 p 或 q？\"}\n  c3 -->|\"是\"| a4[\"直接返回 root（自己是祖先的情况）\"]",
    "complexity": "O(n) / O(h)。易错：无解时返回 `null`（题目保证 p、q 都在树中，所以最后一次返回一定有值）。"
  },
  "235": {
    "key": "235",
    "chapter": "tree",
    "num": "235",
    "name": "二叉搜索树的最近公共祖先",
    "fn": "lowestCommonAncestor",
    "params": [
      "root",
      "p",
      "q"
    ],
    "types": [
      "tree",
      "nodeRef",
      "nodeRef"
    ],
    "returns": "node",
    "compare": "exact",
    "statement": "给定一个二叉搜索树，找到该树中两个指定节点 `p`、`q` 的最近公共祖先。\n示例\n输入：root = [6,2,8,0,4,7,9,null,null,3,5]，p = 2，q = 8\n输出：6\n解释：节点 2 和节点 8 的最近公共祖先是 6",
    "complexity": "O(h) 时间、O(1) 空间（迭代写法），平衡树上是 O(log n)——比 236 的 O(n) 快，而且不需要递归。"
  },
  "701": {
    "key": "701",
    "chapter": "tree",
    "num": "701",
    "name": "二叉搜索树中的插入操作",
    "fn": "insertIntoBST",
    "params": [
      "root",
      "val"
    ],
    "types": [
      "tree",
      "number"
    ],
    "returns": "tree",
    "compare": "exact",
    "statement": "给定二叉搜索树（BST）的根节点 `root` 和要插入树中的值 `val`，将值插入二叉搜索树，并返回插入后二叉搜索树的根节点。输入数据保证新值和原始 BST 中的任意节点值都不同。\n说明：可以存在多种有效的插入方式，只要树在插入后仍是 BST 即可。\n示例\n输入：root = [4,2,7,1,3]，val = 5\n输出：[4,2,7,1,3,5]",
    "complexity": "O(h) / O(1)。"
  },
  "450": {
    "key": "450",
    "chapter": "tree",
    "num": "450",
    "name": "删除二叉搜索树中的节点",
    "fn": "deleteNode",
    "params": [
      "root",
      "key"
    ],
    "types": [
      "tree",
      "number"
    ],
    "returns": "tree",
    "compare": "exact",
    "statement": "给定一个二叉搜索树的根节点 `root` 和一个值 `key`，删除 BST 中的 `key` 对应的节点，并保证 BST 的性质不变，返回删除后 BST 的根节点。\n说明：要求算法时间复杂度为 O(h)，h 为树的高度。\n示例\n输入：root = [5,3,6,2,4,null,7]，key = 3\n输出：[5,4,6,2,null,null,7]\n解释：另一种正确答案是 [5,2,6,null,4,null,7]\n图 4-8｜450 删除节点的三种结构：缺左、缺右、左右都在（用右子树最左节点接左子树）。\nflowchart TD\n  d[\"定位到要删除的节点 cur\"] --> c1{\"cur 没有左孩子？\"}\n  c1 -->|\"是\"| r1[\"用右孩子顶替 cur\"]\n  c1 -->|\"否\"| c2{\"cur 没有右孩子？\"}\n  c2 -->|\"是\"| r2[\"用左孩子顶替 cur\"]\n  c2 -->|\"否\"| r3[\"左右都在：cur.left 挂到「右子树最左节点」的左孩子上，右孩子顶替 cur\"]\n  r1 --> p[\"把结果接回父节点\"]\n  r2 --> p\n  r3 --> p",
    "complexity": "O(h) / O(h)。易错：`return root.left/right` 是「用孩子顶替自己」，由上层 `root.left = ...` 接住——这是删除类题目的标准接法。"
  },
  "669": {
    "key": "669",
    "chapter": "tree",
    "num": "669",
    "name": "修剪二叉搜索树",
    "fn": "trimBST",
    "params": [
      "root",
      "low",
      "high"
    ],
    "types": [
      "tree",
      "number",
      "number"
    ],
    "returns": "tree",
    "compare": "exact",
    "statement": "给你二叉搜索树的根节点 `root`，同时给定最小边界 `low` 和最大边界 `high`。通过修剪二叉搜索树，使得所有节点的值在 `[low, high]` 中。修剪树不应该改变保留在树中的元素的相对结构。\n返回修剪后的树根节点。\n示例\n输入：root = [1,0,2]，low = 1，high = 2\n输出：[1,null,2]\n输入：root = [3,0,4,null,2,null,null,1]，low = 1，high = 3\n输出：[3,2,null,1]",
    "complexity": "O(n) 最坏（树退化成链），平衡时约 O(log n + 输出节点数)。"
  },
  "108": {
    "key": "108",
    "chapter": "tree",
    "num": "108",
    "name": "将有序数组转换为二叉搜索树",
    "fn": "sortedArrayToBST",
    "params": [
      "nums"
    ],
    "types": [
      "array"
    ],
    "returns": "tree",
    "compare": "exact",
    "statement": "给你一个整数数组 `nums`，其中元素已经按升序排列，请你将其转换为一棵高度平衡的二叉搜索树。\n高度平衡二叉树是指一个二叉树每个节点的左右两个子树的高度差的绝对值不超过 1。\n示例\n输入：nums = [-10,-3,0,5,9]\n输出：[0,-3,9,-10,null,5]\n解释：[0,-10,5,null,-3,null,9] 也是正确答案",
    "complexity": "O(n) / O(log n)。要点：`l + (r-l)/2` 而不是 `(l+r)/2`，避免大数溢出（JS 里更安全，但习惯要保持）。"
  },
  "538": {
    "key": "538",
    "chapter": "tree",
    "num": "538",
    "name": "把二叉搜索树转换为累加树",
    "fn": "convertBST",
    "params": [
      "root"
    ],
    "types": [
      "tree"
    ],
    "returns": "tree",
    "compare": "exact",
    "statement": "给出二叉搜索树的根节点，该树的节点值各不相同，请你将其转换为累加树（Greater Sum Tree）：使每个节点 `node` 的新值等于原树中大于或等于 `node.val` 的值之和。\n提醒一下，二叉搜索树满足下列约束：左子树所有节点值小于根，右子树所有节点值大于根。\n示例\n输入：root = [4,1,6,0,2,5,7,null,null,null,3,null,null,null,8]\n输出：[30,36,21,36,35,26,15,null,null,null,33,null,null,null,8]",
    "complexity": "O(n) / O(h)。易错：写成正常中序就变成「前缀和」（从小到大）了，方向反了。"
  },
  "b77": {
    "key": "b77",
    "chapter": "backtrack",
    "num": "77",
    "name": "组合",
    "fn": "combine",
    "params": [
      "n",
      "k"
    ],
    "types": [
      "number",
      "number"
    ],
    "returns": "array2d",
    "compare": "unordered",
    "statement": "给定两个整数 `n` 和 `k`，返回范围 `[1, n]` 中所有可能的 `k` 个数的组合。你可以按任何顺序返回答案。\n示例\n输入：n = 4, k = 2\n输出：[[1,2],[1,3],[1,4],[2,3],[2,4],[3,4]]",
    "complexity": "时间 `O(C(n,k) × k)`，空间 O(k)。易错：不剪枝也能过，但面试官一定会问「怎么优化」——答不上剪枝公式就露馅了。"
  },
  "b216": {
    "key": "b216",
    "chapter": "backtrack",
    "num": "216",
    "name": "组合总和 III",
    "fn": "combinationSum3",
    "params": [
      "k",
      "n"
    ],
    "types": [
      "number",
      "number"
    ],
    "returns": "array2d",
    "compare": "unordered",
    "statement": "找出所有相加之和为 `n` 的 `k` 个数的组合，且满足下列条件：\n- 只使用数字 `1` 到 `9`；\n- 每个数字最多使用一次。\n返回所有可能的有效组合的列表，组合不能包含相同的数字，可以按任意顺序返回。\n示例\n输入：k = 3, n = 7\n输出：[[1,2,4]]\n解释：1 + 2 + 4 = 7，没有其他组合\n输入：k = 3, n = 9\n输出：[[1,2,6],[1,3,5],[2,3,4]]",
    "complexity": "`O(C(9,k) × k)` / O(k)。"
  },
  "b17": {
    "key": "b17",
    "chapter": "backtrack",
    "num": "17",
    "name": "电话号码的字母组合",
    "fn": "letterCombinations",
    "params": [
      "digits"
    ],
    "types": [
      "string"
    ],
    "returns": "array",
    "compare": "unordered",
    "statement": "给定一个仅包含数字 `2-9` 的字符串，返回所有它能表示的字母组合。答案可以按任意顺序返回。\n数字到字母的映射与电话按键相同（2→abc，3→def，…，9→wxyz）。注意 1 不对应任何字母。\n示例\n输入：digits = \"23\"\n输出：[\"ad\",\"ae\",\"af\",\"bd\",\"be\",\"bf\",\"cd\",\"ce\",\"cf\"]\n输入：digits = \"\"\n输出：[]",
    "complexity": "O(4^n × n)，n 为数字个数，每个数字最多 4 个字母。"
  },
  "b39": {
    "key": "b39",
    "chapter": "backtrack",
    "num": "39",
    "name": "组合总和",
    "fn": "combinationSum",
    "params": [
      "candidates",
      "target"
    ],
    "types": [
      "array",
      "number"
    ],
    "returns": "array2d",
    "compare": "unordered",
    "statement": "给你一个无重复元素的整数数组 `candidates` 和一个目标整数 `target`，找出 `candidates` 中可以使数字和为目标数 `target` 的所有不同组合，并以列表形式返回。你可以按任意顺序返回这些组合。\n`candidates` 中的同一个数字可以被无限制重复选取。如果至少一个数字的被选数量不同，则两种组合不同。\n示例\n输入：candidates = [2,3,6,7]，target = 7\n输出：[[2,2,3],[7]]",
    "complexity": "与 target 相关的指数级 / O(target/min)。易错：`dfs(i+1, ...)` 就变成了「每个数只能用一次」（40 题）。"
  },
  "b40": {
    "key": "b40",
    "chapter": "backtrack",
    "num": "40",
    "name": "组合总和 II",
    "fn": "combinationSum2",
    "params": [
      "candidates",
      "target"
    ],
    "types": [
      "array",
      "number"
    ],
    "returns": "array2d",
    "compare": "unordered",
    "statement": "给定一个候选人编号的集合 `candidates` 和一个目标数 `target`，找出 `candidates` 中所有可以使数字和为 `target` 的组合。\n`candidates` 中的每个数字在每个组合中只能使用一次。注意：解集不能包含重复的组合。\n示例\n输入：candidates = [10,1,2,7,6,1,5]，target = 8\n输出：[[1,1,6],[1,2,5],[1,7],[2,6]]",
    "complexity": "指数级 / O(n)。易错：「树层去重」和「树枝去重」是两个概念——`i > start` 是树层去重（同层相同值跳过），`used[i-1]` 是树枝去重。这题只需要前者。"
  },
  "b131": {
    "key": "b131",
    "chapter": "backtrack",
    "num": "131",
    "name": "分割回文串",
    "fn": "partition",
    "params": [
      "s"
    ],
    "types": [
      "string"
    ],
    "returns": "array2d",
    "compare": "unordered",
    "statement": "给你一个字符串 `s`，请你将 `s` 分割成一些子串，使每个子串都是回文串。返回 `s` 所有可能的分割方案。\n示例\n输入：s = \"aab\"\n输出：[[\"a\",\"a\",\"b\"],[\"aa\",\"b\"]]\n输入：s = \"a\"\n输出：[[\"a\"]]\n图 5-1｜131 的切割树：一条边代表切一刀，切出来的段不是回文就剪掉。\nflowchart TD\n  r[\"aab\"] --> p1[\"切 a：剩 ab\"]\n  r --> p2[\"切 aa：剩 b\"]\n  r --> p3[\"切 aab：不是回文，剪掉\"]\n  p1 --> p11[\"切 a：剩 b → a|a|b\"]\n  p1 --> p12[\"切 ab：不是回文，剪掉\"]\n  p2 --> p21[\"切 b：剩空 → aa|b\"]\n  p11 --> p13[\"切 b：剩空 → a|a|b 收集\"]\n  p21 --> p22[\"收集 aa|b\"]",
    "complexity": "`O(n × 2^n)` / O(n)。优化：可以预处理 `dp[i][j]` 表示 `s[i..j]` 是否回文，把判断降到 O(1)。"
  },
  "b93": {
    "key": "b93",
    "chapter": "backtrack",
    "num": "93",
    "name": "复原 IP 地址",
    "fn": "restoreIpAddresses",
    "params": [
      "s"
    ],
    "types": [
      "string"
    ],
    "returns": "array",
    "compare": "unordered",
    "statement": "有效 IP 地址正好由四个整数（每个整数位于 `0` 到 `255` 之间组成，且不能含有前导 `0`）组成，整数之间用 `'.'` 分隔。\n给定一个只包含数字的字符串 `s`，用以表示一个 IP 地址，返回所有可能的有效 IP 地址，这些地址可以通过在 `s` 中插入 `'.'` 来形成。你不能重新排序或删除 `s` 中的任何数字，可以按任何顺序返回答案。\n示例\n输入：s = \"25525511135\"\n输出：[\"255.255.11.135\",\"255.255.111.35\"]\n输入：s = \"0000\"\n输出：[\"0.0.0.0\"]\n输入：s = \"101023\"\n输出：[\"1.0.10.23\",\"1.0.102.3\",\"10.1.0.23\",\"10.10.2.3\",\"101.0.2.3\"]",
    "complexity": "`O(3^4)`（极小数） / O(4)。易错：`valid` 里 `'0'` 的前导判断容易漏；`break` 与 `continue` 的区别——超过 3 位后必然不合法，用 `break`。"
  },
  "b78": {
    "key": "b78",
    "chapter": "backtrack",
    "num": "78",
    "name": "子集",
    "fn": "subsets",
    "params": [
      "nums"
    ],
    "types": [
      "array"
    ],
    "returns": "array2d",
    "compare": "unordered",
    "statement": "给你一个整数数组 `nums`，数组中的元素互不相同。返回该数组所有可能的子集（幂集）。解集不能包含重复的子集，可以按任意顺序返回解集。\n示例\n输入：nums = [1,2,3]\n输出：[[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]\n图 5-2｜78 的子集树：注意每个节点都要收集——子集问题不是只在叶子上取答案。\nflowchart TD\n  r[\"[] 收集\"] --> a[\"[1] 收集\"]\n  r --> b[\"[2] 收集\"]\n  r --> c[\"[3] 收集\"]\n  a --> a2[\"[1,2] 收集\"]\n  a --> a3[\"[1,3] 收集\"]\n  a2 --> a23[\"[1,2,3] 收集\"]\n  b --> b3[\"[2,3] 收集\"]\n  c --> cend[\"[3] 之后再无元素：终止\"]\n  a23 --> end2[\"叶子：终止\"]",
    "complexity": "一共 2^n 个子集，每个子集平均长度 n/2，所以时间 O(n × 2^n)；递归深度 n，空间 O(n)（不计结果数组）。"
  },
  "b90": {
    "key": "b90",
    "chapter": "backtrack",
    "num": "90",
    "name": "子集 II",
    "fn": "subsetsWithDup",
    "params": [
      "nums"
    ],
    "types": [
      "array"
    ],
    "returns": "array2d",
    "compare": "unordered",
    "statement": "给你一个整数数组 `nums`，其中可能包含重复元素，请你返回该数组所有可能的子集（幂集）。\n解集不能包含重复的子集。返回的解集中，子集可以按任意顺序排列。\n示例\n输入：nums = [1,2,2]\n输出：[[],[1],[1,2],[1,2,2],[2],[2,2]]",
    "complexity": "O(n × 2^n) 时间，排序占 O(n log n)。"
  },
  "b491": {
    "key": "b491",
    "chapter": "backtrack",
    "num": "491",
    "name": "递增子序列",
    "fn": "findSubsequences",
    "params": [
      "nums"
    ],
    "types": [
      "array"
    ],
    "returns": "array2d",
    "compare": "unordered",
    "statement": "给你一个整数数组 `nums`，找出并返回所有该数组中不同的递增子序列，递增子序列中至少有两个元素。你可以按任意顺序返回答案。\n数组中可能含有重复元素，如出现两个整数相等，也可以视作递增序列的一种特殊情况。\n示例\n输入：nums = [4,6,7,7]\n输出：[[4,6],[4,6,7],[4,6,7,7],[4,7],[4,7,7],[6,7],[6,7,7],[7,7]]\n输入：nums = [4,4,3,2]\n输出：[[4,4]]",
    "complexity": "`O(n × 2^n)` / O(n)。易错：把 `used` 声明在 `dfs` 外面（会跨层污染）；排序后再做会改变递增关系。"
  },
  "b46": {
    "key": "b46",
    "chapter": "backtrack",
    "num": "46",
    "name": "全排列",
    "fn": "permute",
    "params": [
      "nums"
    ],
    "types": [
      "array"
    ],
    "returns": "array2d",
    "compare": "unordered",
    "statement": "给定一个不含重复数字的数组 `nums`，返回其所有可能的全排列。你可以按任意顺序返回答案。\n示例\n输入：nums = [1,2,3]\n输出：[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]\n图 5-3｜46 的排列树：没有 `startIndex`，靠 `used` 保证同一元素不被重复使用。\nflowchart TD\n  r[\"[]，used 全 false\"] --> p1[\"选 1\"]\n  r --> p2[\"选 2\"]\n  r --> p3[\"选 3\"]\n  p1 --> p12[\"选 2 → [1,2]\"]\n  p1 --> p13[\"选 3 → [1,3]\"]\n  p12 --> p123[\"选 3 → [1,2,3] 收集，used 回退\"]\n  p13 --> p132[\"选 2 → [1,3,2] 收集，used 回退\"]\n  p2 --> q23[\"选 3 → [2,3]\"]\n  q23 --> q231[\"选 1 → [2,3,1] 收集\"]\n  p3 --> r3[\"选 2 → [3,2]，继续\"]",
    "complexity": "n! 个排列，每个长度 n，时间 O(n × n!)；递归深度 n，空间 O(n)。"
  },
  "b47": {
    "key": "b47",
    "chapter": "backtrack",
    "num": "47",
    "name": "全排列 II",
    "fn": "permuteUnique",
    "params": [
      "nums"
    ],
    "types": [
      "array"
    ],
    "returns": "array2d",
    "compare": "unordered",
    "statement": "给定一个可包含重复数字的序列 `nums`，按任意顺序返回所有不重复的全排列。\n示例\n输入：nums = [1,1,2]\n输出：[[1,1,2],[1,2,1],[2,1,1]]\n输入：nums = [1,2,3]\n输出：[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]",
    "complexity": "O(n × n!) 时间（最坏无重复时），空间 O(n)。"
  },
  "b51": {
    "key": "b51",
    "chapter": "backtrack",
    "num": "51",
    "name": "N 皇后",
    "fn": "solveNQueens",
    "params": [
      "n"
    ],
    "types": [
      "number"
    ],
    "returns": "array2d",
    "compare": "unordered",
    "statement": "按照国际象棋的规则，皇后可以攻击与之处在同一行、同一列或同一斜线上的棋子。\nn 皇后问题研究的是如何将 `n` 个皇后放置在 `n×n` 的棋盘上，并且使皇后彼此之间不能相互攻击。\n给你一个整数 `n`，返回所有不同的 n 皇后问题的解决方案。每一种解法包含一个不同的 n 皇后问题棋子放置方案，该方案中 `'Q'` 和 `'.'` 分别代表皇后和空位。\n示例\n输入：n = 4\n输出：[[\".Q..\",\"...Q\",\"Q...\",\"..Q.\"],[\"..Q.\",\"Q...\",\"...Q\",\".Q..\"]]\n图 5-4｜51 的冲突判定：三个集合（列、两条对角线）任一命中就换下一列。\nflowchart TD\n  s[\"尝试在第 row 行第 col 列放皇后\"] --> c{\"任一冲突？① 同列② ↘ 对角线③ ↙ 对角线\"}\n  c -->|\"命中（冲突）\"| bad[\"剪掉这条分支，试下一列\"]\n  c -->|\"都没占用\"| ok[\"放置，递归下一行\"]\n  bad --> s\n  ok --> done{\"row 已经到 n？\"}\n  done -->|\"是\"| res[\"记录一组解，回溯\"]\n  done -->|\"否\"| s",
    "complexity": "O(n!) 级别（实际远小于 n!，因为剪枝很早就生效），空间 O(n²)（棋盘 + 三个数组）。"
  },
  "b37": {
    "key": "b37",
    "chapter": "backtrack",
    "num": "37",
    "name": "解数独",
    "fn": "solveSudoku",
    "params": [
      "board"
    ],
    "types": [
      "board"
    ],
    "returns": "void",
    "compare": "exact",
    "statement": "编写一个程序，通过填充空格来解决数独问题。\n数独的解法需遵循如下规则：数字 `1-9` 在每一行只能出现一次，数字 `1-9` 在每一列只能出现一次，数字 `1-9` 在每一个以粗实线分隔的 `3×3` 宫内只能出现一次（空白格用 `'.'` 表示）。\n示例\n输入：\n[[\"5\",\"3\",\".\",\".\",\"7\",\".\",\".\",\".\",\".\"],\n[\"6\",\".\",\".\",\"1\",\"9\",\"5\",\".\",\".\",\".\"],\n[\".\"  ,\"9\",\"8\",\".\",\".\",\".\",\".\",\"6\",\".\"],\n[\"8\",\".\",\".\",\".\",\"6\",\".\",\".\",\".\",\"3\"],\n[\"4\",\".\",\".\",\"8\",\".\",\"3\",\".\",\".\",\"1\"],\n[\"7\",\".\",\".\",\".\",\"2\",\".\",\".\",\".\",\"6\"],\n[\".\",\"6\",\".\",\".\",\".\",\".\",\"2\",\"8\",\".\"],\n[\".\",\".\",\".\",\"4\",\"1\",\"9\",\".\",\".\",\"5\"],\n[\".\",\".\",\".\",\".\",\"8\",\".\",\".\",\"7\",\"9\"]]\n输出：将上述棋盘填满，每行依次为 534678912 / 672195348 / 198342567 / 859761423 / 426853791 / 713924856 / 961537284 / 287419635 / 345286179",
    "complexity": "指数级，但数独的约束极强，实际搜索空间很小；空间 O(1)（棋盘是原地修改的）。"
  },
  "b332": {
    "key": "b332",
    "chapter": "backtrack",
    "num": "332",
    "name": "重新安排行程",
    "fn": "findItinerary",
    "params": [
      "tickets"
    ],
    "types": [
      "arrayOfPair"
    ],
    "returns": "array",
    "compare": "unordered",
    "statement": "给你一份航线列表 `tickets`，其中 `tickets[i] = [fromi, toi]` 表示飞机出发和降落的机场地点。请你对该行程进行重新规划排序。\n所有这些机票都属于一个从 `JFK`（肯尼迪国际机场）出发的先生，所以该行程必须从 `JFK` 开始。如果存在多种有效的行程，请你按字典序返回最小的行程组合。\n例如，行程 `[\"JFK\", \"LGA\"]` 与 `[\"JFK\", \"LGB\"]` 相比字典序更小。假定所有机票至少存在一种合理的行程，且所有的机票必须都用一次且只能用一次。\n示例\n输入：tickets = [[\"MUC\",\"LHR\"],[\"JFK\",\"MUC\"],[\"SFO\",\"SJC\"],[\"LHR\",\"SFO\"]]\n输出：[\"JFK\",\"MUC\",\"LHR\",\"SFO\",\"SJC\"]\n输入：tickets = [[\"JFK\",\"SFO\"],[\"JFK\",\"ATL\"],[\"SFO\",\"ATL\"],[\"ATL\",\"JFK\"],[\"ATL\",\"SFO\"]]\n输出：[\"JFK\",\"ATL\",\"JFK\",\"SFO\",\"ATL\",\"SFO\"]",
    "complexity": "`O(E log E)` / O(E)。要点：这是「后序收集 + 逆序输出」的欧拉路径写法，比「先序判断剩余边数」的版本短得多，也不会陷入死循环。原书用 `res.length === tickets.length + 1` 判断终止，本写法用「边用完自然结束」更简洁。"
  },
  "g455": {
    "key": "g455",
    "chapter": "greedy",
    "num": "455",
    "name": "分发饼干",
    "fn": "findContentChildren",
    "params": [
      "g",
      "s"
    ],
    "types": [
      "array",
      "array"
    ],
    "returns": "number",
    "compare": "exact",
    "statement": "假设你是一位很棒的家长，想要给你的孩子们一些小饼干。但是，每个孩子最多只能给一块饼干。\n对每个孩子 `i`，都有一个胃口值 `g[i]`，这是能让孩子们满足胃口的饼干的最小尺寸；并且每块饼干 `j`，都有一个尺寸 `s[j]`。如果 `s[j] >= g[i]`，我们可以将这个饼干 `j` 分配给孩子 `i`，这个孩子会得到满足。你的目标是尽可能满足越多数量的孩子，并输出这个最大数值。\n示例\n输入：g = [1,2,3]，s = [1,1]\n输出：1\n解释：你有三个孩子和两块小饼干，3 个孩子的胃口值分别是 1、2、3。虽然你有两块小饼干，由于他们的尺寸都是 1，你只能让胃口值是 1 的孩子满足，所以输出 1。",
    "complexity": "O(n log n + m log m) / O(1)（原地排序）。要点：用一个 `index` 自减来遍历饼干，避免双层 for——原书专门点出这是常用技巧。也可以反向写「小饼干喂小胃口」，结果相同。"
  },
  "g376": {
    "key": "g376",
    "chapter": "greedy",
    "num": "376",
    "name": "摆动序列",
    "fn": "wiggleMaxLength",
    "params": [
      "nums"
    ],
    "types": [
      "array"
    ],
    "returns": "number",
    "compare": "exact",
    "statement": "如果连续数字之间的差严格地在正数和负数之间交替，则数字序列称为摆动序列。第一个差（如果存在的话）可能是正数或负数。仅有一个元素或者含两个不等元素的序列也视作摆动序列。\n子序列可以通过从原始序列中删除一些（也可以不删除）元素来获得，剩下的元素保持其原始顺序。\n给你一个整数数组 `nums`，返回 `nums` 中作为摆动序列的最长子序列的长度。\n示例\n输入：nums = [1,7,4,9,2,5]\n输出：6\n解释：整个序列为摆动序列，差值依次为 +6、-3、+5、-7、+3\n输入：nums = [1,17,5,10,13,15,10,5,16,8]\n输出：7\n解释：其中一个摆动序列是 [1,17,10,13,10,16,8]",
    "complexity": "O(n) 时间、O(1) 空间。"
  },
  "g53": {
    "key": "g53",
    "chapter": "greedy",
    "num": "53",
    "name": "最大子数组和",
    "fn": "maxSubArray",
    "params": [
      "nums"
    ],
    "types": [
      "array"
    ],
    "returns": "number",
    "compare": "exact",
    "statement": "给你一个整数数组 `nums`，请你找出一个具有最大和的连续子数组（子数组最少包含一个元素），返回其最大和。\n子数组是数组中的一个连续部分。\n示例\n输入：nums = [-2,1,-3,4,-1,2,1,-5,4]\n输出：6\n解释：连续子数组 [4,-1,2,1] 的和最大，为 6",
    "complexity": "O(n) / O(1)。易错：`max` 必须初始化成 `-Infinity`（不能是 0，否则全负数会返回 0）。同一题 DP 解法见 §7.5.1——面试常被要求「两种都写一遍」。"
  },
  "g122": {
    "key": "g122",
    "chapter": "greedy",
    "num": "122",
    "name": "买卖股票的最佳时机 II",
    "fn": "maxProfit",
    "params": [
      "prices"
    ],
    "types": [
      "array"
    ],
    "returns": "number",
    "compare": "exact",
    "statement": "给你一个整数数组 `prices`，其中 `prices[i]` 表示某支股票第 `i` 天的价格。\n在每一天，你可以决定是否购买和/或出售股票。你在任何时候最多只能持有一股股票，然而你可以在同一天先购买再出售。返回你能获得的最大利润。\n示例\n输入：prices = [7,1,5,3,6,4]\n输出：7\n解释：在第 2 天买入，第 3 天卖出，利润 4；第 4 天买入，第 5 天卖出，利润 3；总利润 7",
    "complexity": "O(n) / O(1)。要点：这题的贪心视角（收集每天正差价）与 DP 视角（持股/不持股两状态）等价，面试时说清「为什么拆开求和等于整段利润」是加分项。DP 解法见 §7.4.2。"
  },
  "g55": {
    "key": "g55",
    "chapter": "greedy",
    "num": "55",
    "name": "跳跃游戏",
    "fn": "canJump",
    "params": [
      "nums"
    ],
    "types": [
      "array"
    ],
    "returns": "boolean",
    "compare": "exact",
    "statement": "给你一个非负整数数组 `nums`，你最初位于数组的第一个下标。数组中的每个元素代表你在该位置可以跳跃的最大长度。\n判断你是否能够到达最后一个下标，如果可以，返回 `true`；否则返回 `false`。\n示例\n输入：nums = [2,3,1,1,4]\n输出：true\n解释：可以先跳 1 步到下标 1，再跳 3 步到最后一个下标\n输入：nums = [3,2,1,0,4]\n输出：false\n图 6-1｜55 的覆盖范围：只维护一个 `cover`，`i` 走不出 `cover` 就说明卡住了。\nflowchart TD\n  a[\"cover = 0，i = 0\"] --> b{\"i ≤ cover？\"}\n  b -->|\"是\"| c[\"cover = max(cover, i + nums[i])\"]\n  c --> d{\"cover ≥ 末尾下标？\"}\n  d -->|\"是\"| ok[\"能到达终点\"]\n  d -->|\"否\"| e[\"i++\"]\n  e --> b\n  b -->|\"否：i 已经超过覆盖范围\"| fail[\"卡住了，永远到不了终点\"]",
    "complexity": "O(n) / O(1)。易错：循环条件写成 `i < nums.length` 就失去了「覆盖」的含义。"
  },
  "g45": {
    "key": "g45",
    "chapter": "greedy",
    "num": "45",
    "name": "跳跃游戏 II",
    "fn": "jump",
    "params": [
      "nums"
    ],
    "types": [
      "array"
    ],
    "returns": "number",
    "compare": "exact",
    "statement": "给定一个长度为 `n` 的 0 索引整数数组 `nums`。初始位置为 `nums[0]`。\n每个元素 `nums[i]` 表示从索引 `i` 向前跳转的最大长度。换句话说，如果你在 `nums[i]` 处，你可以跳转到任意 `nums[i] < j <= i + nums[i]` 处。\n返回到达 `nums[n-1]` 的最小跳跃次数。生成的测试用例可以到达 `nums[n-1]`。\n示例\n输入：nums = [2,3,1,1,4]\n输出：2\n解释：跳到最后一个下标的最小跳跃次数是 2。先跳 1 步到下标 1，再跳 3 步到最后一个下标。\n图 6-2｜45 的层式扩张：把「一步能到的范围」当一层，层数就是最少步数。\nflowchart TD\n  s[\"步数 ans = 0，当前层边界 end = 0，最远 next = 0\"] --> loop[\"i 从头扫到 nums.length − 2\"]\n  loop --> upd[\"next = max(next, i + nums[i])\"]\n  upd --> chk{\"i 走到当前层边界 end？\"}\n  chk -->|\"是\"| inc[\"ans++，end = next（进入下一层）\"]\n  chk -->|\"否\"| loop\n  inc --> loop\n  loop --> done[\"扫到末尾：ans 就是最少步数\"]",
    "complexity": "O(n) / O(1)。要点：「以覆盖范围分层」是这类题的核心思想，可以解释为「尽量少跳，就每次在一步能到的范围里选能跳最远的点」。"
  },
  "g1005": {
    "key": "g1005",
    "chapter": "greedy",
    "num": "1005",
    "name": "K 次取反后最大化的数组和",
    "fn": "largestSumAfterKNegations",
    "params": [
      "nums",
      "k"
    ],
    "types": [
      "array",
      "number"
    ],
    "returns": "number",
    "compare": "exact",
    "statement": "给你一个整数数组 `nums` 和一个整数 `k`，按以下方法修改该数组：\n- 选择某个下标 `i` 并将 `nums[i]` 替换为 `-nums[i]`。\n重复这个过程恰好 `k` 次。你可以多次选择同一个下标 `i`。\n以这种方式修改数组后，返回数组可能的最大和。\n示例\n输入：nums = [4,2,3]，k = 1\n输出：5\n输入：nums = [3,-1,0,2]，k = 3\n输出：6\n输入：nums = [2,-3,-1,5,-4]，k = 2\n输出：13",
    "complexity": "O(n log n) / O(n)。易错：取反负数后数组不再有序，剩余次数要重新找最小值。"
  },
  "g134": {
    "key": "g134",
    "chapter": "greedy",
    "num": "134",
    "name": "加油站",
    "fn": "canCompleteCircuit",
    "params": [
      "gas",
      "cost"
    ],
    "types": [
      "array",
      "array"
    ],
    "returns": "number",
    "compare": "exact",
    "statement": "在一条环路上有 `n` 个加油站，其中第 `i` 个加油站有汽油 `gas[i]` 升。\n你有一辆油箱容量无限的汽车，打算从第 `i` 个加油站开往第 `i+1` 个加油站，需要消耗汽油 `cost[i]` 升。你从其中的一个加油站出发，开始时油箱为空。\n给定两个整数数组 `gas` 和 `cost`，如果你可以按顺序绕环路行驶一周，则返回出发时加油站的编号，否则返回 `-1`。如果存在解，则保证它是唯一的。\n示例\n输入：gas = [1,2,3,4,5]，cost = [3,4,5,1,2]\n输出：3\n解释：从 3 号加油站出发，可获得 4 升汽油，此时油箱有 4 升，开往 4 号站需消耗 1 升，还剩 3 升……以此类推，可以回到 3 号站\n输入：gas = [2,3,4]，cost = [3,4,3]\n输出：-1",
    "complexity": "1. 总账：若 `sum(gas) < sum(cost)`，无论从哪出发都不可能绕一圈，直接返回 -1。"
  },
  "g135": {
    "key": "g135",
    "chapter": "greedy",
    "num": "135",
    "name": "分发糖果",
    "fn": "candy",
    "params": [
      "ratings"
    ],
    "types": [
      "array"
    ],
    "returns": "number",
    "compare": "exact",
    "statement": "`n` 个孩子站成一排。给你一个整数数组 `ratings` 表示每个孩子的评分。\n你需要按照以下要求，给这些孩子分发糖果：\n- 每个孩子至少分配到 1 个糖果；\n- 相邻两个孩子评分更高的孩子会获得更多的糖果。\n请你给每个孩子分发糖果，计算并返回需要准备的最少糖果数目。\n示例\n输入：ratings = [1,0,2]\n输出：5\n解释：分别给 2、1、2 个糖果\n输入：ratings = [1,2,2]\n输出：4\n解释：分别给 1、2、1 个糖果\n图 6-3｜135 的两趟扫描：左→右保证「右边更大者更多」，右→左补齐另一方向，两次都取 `max`。\nflowchart TD\n  a[\"每人先发 1 颗：[1, 1, 1]\"] --> b[\"左→右：右边更大则 右边 = 左边 + 1\"]\n  b --> c[\"得到 [1, 1, 2]：「左 < 右」满足了\"]\n  c --> d[\"右→左：左边更大则 左边 = max(左边, 右边+1)\"]\n  d --> e[\"得到 [2, 1, 2]：两个方向都满足，总和 5\"]",
    "complexity": "O(n) 时间、O(n) 空间。"
  },
  "g860": {
    "key": "g860",
    "chapter": "greedy",
    "num": "860",
    "name": "柠檬水找零",
    "fn": "lemonadeChange",
    "params": [
      "bills"
    ],
    "types": [
      "array"
    ],
    "returns": "boolean",
    "compare": "exact",
    "statement": "在柠檬水摊上，每一杯柠檬水的售价为 `5` 美元。顾客排队购买你的产品（按账单 `bills` 的顺序）一次购买一杯。\n每位顾客只买一杯柠檬水，然后向你付 `5` 美元、`10` 美元或 `20` 美元。你必须给每个顾客正确找零，也就是说净交易是每位顾客向你支付 `5` 美元。\n注意，一开始你手头没有任何零钱。如果你能给每位顾客正确找零，返回 `true`，否则返回 `false`。\n示例\n输入：bills = [5,5,5,10,20]\n输出：true\n输入：bills = [5,5,10,10,20]\n输出：false\n解释：前两位顾客各付 5 美元，第三、四位各付 10 美元（各找零 5 美元，此时手里只剩两个 10），第五位付 20 美元需要找 15 美元，但你只有一个 10 和一个 5，不够。",
    "complexity": "O(n) 时间、O(1) 空间。"
  },
  "g406": {
    "key": "g406",
    "chapter": "greedy",
    "num": "406",
    "name": "根据身高重建队列",
    "fn": "reconstructQueue",
    "params": [
      "people"
    ],
    "types": [
      "matrix"
    ],
    "returns": "array2d",
    "compare": "unordered",
    "statement": "假设有打乱顺序的一群人站成一个队列，数组 `people` 表示队列中一些人的属性（不一定按顺序）。每个 `people[i] = [hi, ki]` 表示第 `i` 个人的身高为 `hi`，前面正好有 `ki` 个身高大于或等于 `hi` 的人。\n请你重新构造并返回输入数组 `people` 所表示的队列。返回的队列应该格式化为数组 `queue`，其中 `queue[j] = [hj, kj]` 是队列中第 `j` 个人的属性（`queue[0]` 是排在队列前面的人）。\n示例\n输入：people = [[7,0],[4,4],[7,1],[5,0],[6,1],[5,2]]\n输出：[[5,0],[7,0],[5,2],[6,1],[4,4],[7,1]]",
    "complexity": "排序 O(n log n)，插入 n 次、每次 `splice` 是 O(n)，总 O(n²)。n ≤ 2000，够用。若要优化，可以用「预留空位 + 从矮到高填」的写法，或平衡树，但面试不必要。"
  },
  "g452": {
    "key": "g452",
    "chapter": "greedy",
    "num": "452",
    "name": "用最少数量的箭引爆气球",
    "fn": "findMinArrowShots",
    "params": [
      "points"
    ],
    "types": [
      "matrix"
    ],
    "returns": "number",
    "compare": "exact",
    "statement": "有一些球形气球贴在一堵用 XY 平面表示的墙面上。墙面上的气球记录在整数数组 `points`，其中 `points[i] = [xstart, xend]` 表示水平直径在 `xstart` 和 `xend` 之间的气球。你不知道气球的确切 y 坐标。\n一支弓箭可以沿着 x 轴从不同点完全垂直地射出。在坐标 x 处射出一支箭，若有一个气球的直径的开始和结束坐标为 `xstart`、`xend`，且满足 `xstart ≤ x ≤ xend`，则该气球会被引爆。可以射出的弓箭的数量没有限制。弓箭一旦被射出之后，可以无限地前进。\n给你一个数组 `points`，返回引爆所有气球所必须射出的最小弓箭数。\n示例\n输入：points = [[10,16],[2,8],[1,6],[7,12]]\n输出：2\n解释：在 x = 6 处射出一支箭可以引爆 [2,8] 和 [1,6]；在 x = 11 处射出一支箭可以引爆 [10,16] 和 [7,12]\n图 6-4｜452 的一箭多穿：按右端点排序后，箭永远放在「当前还没被射穿的区间」的右端点。\nflowchart TD\n  s[\"按右端点升序：[1,6] [2,8] [7,12] [10,16]\"] --> g1[\"第一箭放 6：射穿 [1,6]、[2,8]\"]\n  g1 --> g2[\"7 已超过 6，第二箭放 12：射穿 [7,12]、[10,16]\"]\n  g2 --> ans[\"答案 2（最优）\"]",
    "complexity": "O(n log n) 排序 + O(n) 扫描。"
  },
  "g435": {
    "key": "g435",
    "chapter": "greedy",
    "num": "435",
    "name": "无重叠区间",
    "fn": "eraseOverlapIntervals",
    "params": [
      "intervals"
    ],
    "types": [
      "matrix"
    ],
    "returns": "number",
    "compare": "exact",
    "statement": "给定一个区间的集合 `intervals`，其中 `intervals[i] = [starti, endi]`。返回需要移除区间的最小数量，使剩下的区间互不重叠。\n注意：区间 `[1,2]` 和 `[2,3]` 的边界相互「接触」，但没有相互重叠。\n示例\n输入：intervals = [[1,2],[2,3],[3,4],[1,3]]\n输出：1\n解释：移除 [1,3] 后，剩下的区间没有重叠",
    "complexity": "O(n log n) / O(1)。对比记忆：452 按左端排序求「最少箭」，435 按右端排序求「最多保留」——排序键选错，答案就错。"
  },
  "g763": {
    "key": "g763",
    "chapter": "greedy",
    "num": "763",
    "name": "划分字母区间",
    "fn": "partitionLabels",
    "params": [
      "s"
    ],
    "types": [
      "string"
    ],
    "returns": "array",
    "compare": "exact",
    "statement": "给你一个字符串 `s`。我们要把这个字符串划分为尽可能多的片段，同一字母最多出现在一个片段中。\n注意，划分结果需要满足：将所有划分结果按顺序连接，得到的字符串仍然是 `s`。\n返回一个表示每个字符串片段的长度的列表。\n示例\n输入：s = \"ababcbacadefegdehijhklij\"\n输出：[9,7,8]\n解释：划分结果为 \"ababcbaca\"、\"defegde\"、\"hijhklij\"，每个字母最多出现在一个片段中",
    "complexity": "O(n) 时间、O(1) 空间（26 个桶）。"
  },
  "g56": {
    "key": "g56",
    "chapter": "greedy",
    "num": "56",
    "name": "合并区间",
    "fn": "merge",
    "params": [
      "intervals"
    ],
    "types": [
      "matrix"
    ],
    "returns": "array2d",
    "compare": "unordered",
    "statement": "以数组 `intervals` 表示若干个区间的集合，其中单个区间为 `intervals[i] = [starti, endi]`。请你合并所有重叠的区间，并返回一个不重叠的区间数组，该数组需恰好覆盖输入中的所有区间。\n示例\n输入：intervals = [[1,3],[2,6],[8,10],[15,18]]\n输出：[[1,6],[8,10],[15,18]]\n解释：区间 [1,3] 和 [2,6] 重叠，将它们合并为 [1,6]",
    "complexity": "O(n log n) 排序 + O(n) 合并。"
  },
  "g738": {
    "key": "g738",
    "chapter": "greedy",
    "num": "738",
    "name": "单调递增的数字",
    "fn": "monotoneIncreasingDigits",
    "params": [
      "n"
    ],
    "types": [
      "number"
    ],
    "returns": "number",
    "compare": "exact",
    "statement": "当且仅当每个相邻位数上的数字 `x` 和 `y` 满足 `x <= y` 时，我们称这个整数是单调递增的。\n给定一个整数 `n`，返回小于或等于 `n` 的最大数字，且数字呈单调递增。\n示例\n输入：n = 10\n输出：9\n输入：n = 1234\n输出：1234\n输入：n = 332\n输出：299",
    "complexity": "O(L)（L 为位数） / O(L)。易错：不能在第一次冲突就结束，必须扫完全程（例：`332` → `329` → `299`）。"
  },
  "g714": {
    "key": "g714",
    "chapter": "greedy",
    "num": "714",
    "name": "买卖股票的最佳时机含手续费",
    "fn": "maxProfit",
    "params": [
      "prices",
      "fee"
    ],
    "types": [
      "array",
      "number"
    ],
    "returns": "number",
    "compare": "exact",
    "statement": "给定一个整数数组 `prices`，其中 `prices[i]` 表示第 `i` 天的股票价格；整数 `fee` 代表了交易股票的手续费用。\n你可以无限次地完成交易，但是你每笔交易都需要付手续费。如果你已经购买了一个股票，在卖出它之前你就不能再继续购买股票了。返回获得利润的最大值。\n注意：这里的一笔交易指买入持有并卖出股票的整个过程，每笔交易你只需要为一次支付手续费。\n示例\n输入：prices = [1,3,2,8,4,9]，fee = 2\n输出：8\n解释：在此处买入 prices[0] = 1，在此处卖出 prices[3] = 8，利润 8-1-2 = 5；在此处买入 prices[4] = 4，在此处卖出 prices[5] = 9，利润 9-4-2 = 3；总利润 5+3 = 8",
    "complexity": "O(n) / O(1)。要点：`buy = prices[i]` 这一句是全题灵魂——它让「卖出」和「继续持有」两种选择可以无缝衔接。DP 解法见 §7.4.6。"
  },
  "g968": {
    "key": "g968",
    "chapter": "greedy",
    "num": "968",
    "name": "监控二叉树",
    "fn": "minCameraCover",
    "params": [
      "root"
    ],
    "types": [
      "tree"
    ],
    "returns": "number",
    "compare": "exact",
    "statement": "给定一个二叉树，我们在树的节点上安装摄像头。节点上的每个摄像头都可以监视其父节点、自身及其直接子节点。\n计算监控树的所有节点所需的最小摄像头数量。\n示例\n输入：root = [0,0,null,0,0]\n输出：1\n解释：摄像头放在叶子节点（值为 0 的节点）上，可以监控整棵树\n输入：root = [0,0,null,0,null,0,null,null,0]\n输出：2",
    "complexity": "O(n) 时间、O(h) 递归栈。"
  },
  "d509": {
    "key": "d509",
    "chapter": "dp",
    "num": "509",
    "name": "斐波那契数",
    "fn": "fib",
    "params": [
      "n"
    ],
    "types": [
      "number"
    ],
    "returns": "number",
    "compare": "exact",
    "statement": "斐波那契数（通常用 `F(n)` 表示）形成的序列称为斐波那契数列。该数列由 `0` 和 `1` 开始，后面的每一项数字都是前面两项数字的和：\n`F(0) = 0，F(1) = 1，F(n) = F(n - 1) + F(n - 2)`，其中 `n > 1`。\n给定 `n`，请计算 `F(n)`。\n示例\n输入：n = 2\n输出：1\n解释：F(2) = F(1) + F(0) = 1 + 0 = 1\n输入：n = 4\n输出：3",
    "complexity": "O(n) / O(1)。要点：这题的价值在于「暴露你懂不懂状态压缩」——从数组到两个变量，就是「滚动数组」的最简形式。"
  },
  "d70": {
    "key": "d70",
    "chapter": "dp",
    "num": "70",
    "name": "爬楼梯",
    "fn": "climbStairs",
    "params": [
      "n"
    ],
    "types": [
      "number"
    ],
    "returns": "number",
    "compare": "exact",
    "statement": "假设你正在爬楼梯。需要 `n` 阶你才能到达楼顶。\n每次你可以爬 `1` 或 `2` 个台阶。你有多少种不同的方法可以爬到楼顶呢？\n示例\n输入：n = 2\n输出：2\n解释：有两种方法可以爬到楼顶：1 阶 + 1 阶、2 阶\n输入：n = 3\n输出：3\n解释：1+1+1、1+2、2+1",
    "complexity": "O(n) / O(1)。要点：这题是「完全背包求排列数」的原型（§7.3.2 会用它验证遍历顺序）。"
  },
  "d746": {
    "key": "d746",
    "chapter": "dp",
    "num": "746",
    "name": "使用最小花费爬楼梯",
    "fn": "minCostClimbingStairs",
    "params": [
      "cost"
    ],
    "types": [
      "array"
    ],
    "returns": "number",
    "compare": "exact",
    "statement": "给你一个整数数组 `cost`，其中 `cost[i]` 是从楼梯第 `i` 个台阶向上爬需要支付的费用。一旦你支付此费用，即可选择向上爬一个或者两个台阶。\n你可以选择从下标为 `0` 或下标为 `1` 的台阶开始爬楼梯。\n请你计算并返回达到楼梯顶部的最低花费。\n示例\n输入：cost = [10,15,20]\n输出：15\n解释：从下标 1 开始，支付 15，向上爬两个台阶到达顶部\n输入：cost = [1,100,1,1,1,100,1,1,100,1]\n输出：6",
    "complexity": "O(n) / O(1)。易错：`dp` 长度是 `n+1`（楼顶是第 n 阶）；`dp[0]=dp[1]=0` 是「站上去不花钱」，别写成 cost 值。"
  },
  "d62": {
    "key": "d62",
    "chapter": "dp",
    "num": "62",
    "name": "不同路径",
    "fn": "uniquePaths",
    "params": [
      "m",
      "n"
    ],
    "types": [
      "number",
      "number"
    ],
    "returns": "number",
    "compare": "exact",
    "statement": "一个机器人位于一个 `m × n` 网格的左上角（起始点在下图中标记为 \"Start\"）。\n机器人每次只能向下或者向右移动一步。机器人试图达到网格的右下角（在下图中标记为 \"Finish\"）。\n问总共有多少条不同的路径？\n示例\n输入：m = 3, n = 7\n输出：28\n输入：m = 3, n = 2\n输出：3",
    "complexity": "O(mn) / O(n)。要点：一维写法里 `dp[j]`（等号右边）是「上一行」，`dp[j-1]` 是「本行已更新」——这就是滚动数组的精髓：在一行内覆盖，用更新顺序代替维度。"
  },
  "d63": {
    "key": "d63",
    "chapter": "dp",
    "num": "63",
    "name": "不同路径 II",
    "fn": "uniquePathsWithObstacles",
    "params": [
      "grid"
    ],
    "types": [
      "matrix"
    ],
    "returns": "number",
    "compare": "exact",
    "statement": "一个机器人位于一个 `m x n` 网格的左上角。机器人每次只能向下或者向右移动一步。机器人试图达到网格的右下角。\n现在考虑网格中有障碍物。那么从左上角到右下角将会有多少条不同的路径？\n网格中的障碍物和空位置分别用 `1` 和 `0` 来表示。\n示例\n输入：obstacleGrid = [[0,0,0],[0,1,0],[0,0,0]]\n输出：2\n解释：3x3 网格的正中间有一个障碍物，从左上角到右下角一共有 2 条不同的路径\n输入：obstacleGrid = [[0,1],[0,0]]\n输出：1",
    "complexity": "O(mn) / O(n)。易错：① 起点/终点有障碍要返回 0；② 第一列不能简单置 1，障碍之后全是 0。"
  },
  "d343": {
    "key": "d343",
    "chapter": "dp",
    "num": "343",
    "name": "整数拆分",
    "fn": "integerBreak",
    "params": [
      "n"
    ],
    "types": [
      "number"
    ],
    "returns": "number",
    "compare": "exact",
    "statement": "给定一个正整数 `n`，将其拆分为 `k` 个正整数的和（`k >= 2`），并使这些整数的乘积最大化。\n返回你可以获得的最大乘积。\n示例\n输入：n = 2\n输出：1\n解释：2 = 1 + 1，乘积 1 × 1 = 1\n输入：n = 10\n输出：36\n解释：10 = 3 + 3 + 4，乘积 3 × 3 × 4 = 36",
    "complexity": "O(n²) / O(n)。易错：`j` 只需枚举到 `i/2`（对称）；`j*(i-j)` 这一项不能漏——那是「只拆两步」的情形。数学结论：全拆成 3 最优，可 O(1) 解，面试可提一嘴。"
  },
  "d96": {
    "key": "d96",
    "chapter": "dp",
    "num": "96",
    "name": "不同的二叉搜索树",
    "fn": "numTrees",
    "params": [
      "n"
    ],
    "types": [
      "number"
    ],
    "returns": "number",
    "compare": "exact",
    "statement": "给你一个整数 `n`，求恰由 `n` 个节点组成且节点值从 `1` 到 `n` 互不相同的二叉搜索树有多少种？返回满足题意的二叉搜索树的种数。\n示例\n输入：n = 3\n输出：5\n输入：n = 1\n输出：1",
    "complexity": "O(n²) / O(n)。易错：`dp[0]=1` 是关键（很多人设 0，导致全 0）。"
  },
  "d416": {
    "key": "d416",
    "chapter": "dp",
    "num": "416",
    "name": "分割等和子集",
    "fn": "canPartition",
    "params": [
      "nums"
    ],
    "types": [
      "array"
    ],
    "returns": "boolean",
    "compare": "exact",
    "statement": "给你一个只包含正整数的非空数组 `nums`。请判断是否可以将这个数组分割成两个子集，使得两个子集的元素和相等。\n示例\n输入：nums = [1,5,11,5]\n输出：true\n解释：数组可以分割成 [1,5,5] 和 [11]\n输入：nums = [1,2,3,5]\n输出：false",
    "complexity": "O(n × target) / O(target)。要点：这题是「01 背包」的入门题，关键在于识别「重量和价值相同」这个转化——说不出这个转化，面试官会认为你只是背了模板。"
  },
  "d1049": {
    "key": "d1049",
    "chapter": "dp",
    "num": "1049",
    "name": "最后一块石头的重量 II",
    "fn": "lastStoneWeightII",
    "params": [
      "stones"
    ],
    "types": [
      "array"
    ],
    "returns": "number",
    "compare": "exact",
    "statement": "有一堆石头，用整数数组 `stones` 表示。其中 `stones[i]` 表示第 `i` 块石头的重量。\n每一回合，从中选出任意两块石头，然后将它们一起粉碎。假设石头的重量分别为 `x` 和 `y`，且 `x <= y`，那么粉碎的可能结果如下：\n- 如果 `x == y`，那么两块石头都会被完全粉碎；\n- 如果 `x != y`，那么重量为 `x` 的石头将会完全粉碎，而重量为 `y` 的石头新重量为 `y - x`。\n最后，最多只会剩下一块石头。返回此石头最小的可能重量。如果没有石头剩下，就返回 `0`。\n示例\n输入：stones = [2,7,4,1,8,1]\n输出：1\n解释：组合 2 和 4 得到 2，7 和 8 得到 1，2 和 1 得到 1，所以最小的可能重量是 1\n输入：stones = [31,26,33,21,40]\n输出：5",
    "complexity": "O(n × target) / O(target)。要点：与 416 几乎同构，差别只在「判断能否恰好装满」vs「求最大不超过 target 的和」。"
  },
  "d494": {
    "key": "d494",
    "chapter": "dp",
    "num": "494",
    "name": "目标和",
    "fn": "findTargetSumWays",
    "params": [
      "nums",
      "target"
    ],
    "types": [
      "array",
      "number"
    ],
    "returns": "number",
    "compare": "exact",
    "statement": "给你一个整数数组 `nums` 和一个整数 `target`。向数组中的每个整数前添加 `'+'` 或 `'-'`，然后串联起所有整数，可以构造一个表达式：\n例如，`nums = [2, 1]`，可以在 `2` 之前添加 `'+'`，在 `1` 之前添加 `'-'`，然后串联起来得到表达式 `\"+2-1\"`。\n返回可以通过上述方法构造的、运算结果等于 `target` 的不同表达式的数目。\n示例\n输入：nums = [1,1,1,1,1]，target = 3\n输出：5\n解释：一共有 5 种方法让最终目标和为 3\n输入：nums = [1]，target = 1\n输出：1",
    "complexity": "O(n × bag) / O(bag)。易错：① `dp[0]=1`（组合计数题的通则）；② 求方案数用 `+=`，求最值用 `max`；③ 数组里有 0 时，`dp[0]` 仍为 1，但内层循环 `j >= num` 依然成立，结果自然翻倍——这是对的（选/不选 0 是两种方案）。"
  },
  "d474": {
    "key": "d474",
    "chapter": "dp",
    "num": "474",
    "name": "一和零",
    "fn": "findMaxForm",
    "params": [
      "strs",
      "m",
      "n"
    ],
    "types": [
      "strArray",
      "number",
      "number"
    ],
    "returns": "number",
    "compare": "exact",
    "statement": "给你一个二进制字符串数组 `strs` 和两个整数 `m` 和 `n`。\n请你找出并返回 `strs` 的最大子集的长度，该子集中最多有 `m` 个 `0` 和 `n` 个 `1`。\n如果 `x` 的所有元素也是 `y` 的元素，集合 `x` 是集合 `y` 的子集。\n示例\n输入：strs = [\"10\",\"0001\",\"111001\",\"1\",\"0\"]，m = 5，n = 3\n输出：4\n解释：最多有 5 个 0 和 3 个 1 的最大子集是 {\"10\",\"0001\",\"1\",\"0\"}，一共 4 个元素",
    "complexity": "O(len × m × n) / O(mn)。易错：两个维度都要倒序；先统计 0/1 个数再进背包。"
  },
  "d518": {
    "key": "d518",
    "chapter": "dp",
    "num": "518",
    "name": "零钱兑换 II",
    "fn": "change",
    "params": [
      "amount",
      "coins"
    ],
    "types": [
      "number",
      "array"
    ],
    "returns": "number",
    "compare": "exact",
    "statement": "给你一个整数数组 `coins` 表示不同面额的硬币，另给一个整数 `amount` 表示总金额。\n请你计算并返回可以凑成总金额的硬币组合数。如果任何硬币组合都无法凑出总金额，返回 `0`。\n假设每一种面额的硬币有无限个。\n注意：你可以认为每种硬币的数量是无限的；并且顺序不同的组合视为同一种组合。\n示例\n输入：amount = 5，coins = [1,2,5]\n输出：4\n解释：有四种方式凑成总金额：5=5、5=2+2+1、5=2+1+1+1、5=1+1+1+1+1",
    "complexity": "O(amount × n) / O(amount)。易错：若把两个循环调换，答案会变成「排列数」（偏大），这是本节最重要的对比实验——建议你自己跑一遍两种顺序，看差值。"
  },
  "d377": {
    "key": "d377",
    "chapter": "dp",
    "num": "377",
    "name": "组合总和 IV",
    "fn": "combinationSum4",
    "params": [
      "nums",
      "target"
    ],
    "types": [
      "array",
      "number"
    ],
    "returns": "number",
    "compare": "exact",
    "statement": "给你一个由不同整数组成的数组 `nums`，和一个目标整数 `target`。请你从 `nums` 中找出并返回总和为 `target` 的元素组合的个数。\n题目数据保证答案符合 32 位整数范围。\n注意：顺序不同的序列被视作不同的组合。\n示例\n输入：nums = [1,2,3]，target = 4\n输出：7\n解释：所有可能的组合为：(1,1,1,1)、(1,1,2)、(1,2,1)、(1,3)、(2,1,1)、(2,2)、(3,1)",
    "complexity": "O(target × n)。"
  },
  "d322": {
    "key": "d322",
    "chapter": "dp",
    "num": "322",
    "name": "零钱兑换",
    "fn": "coinChange",
    "params": [
      "coins",
      "amount"
    ],
    "types": [
      "array",
      "number"
    ],
    "returns": "number",
    "compare": "exact",
    "statement": "给你一个整数数组 `coins`，表示不同面额的硬币；以及一个整数 `amount`，表示总金额。\n计算并返回可以凑成总金额所需的最少的硬币个数。如果没有任何一种硬币组合能组成总金额，返回 `-1`。\n你可以认为每种硬币的数量是无限的。\n示例\n输入：coins = [1,2,5]，amount = 11\n输出：3\n解释：11 = 5 + 5 + 1\n输入：coins = [2]，amount = 3\n输出：-1",
    "complexity": "O(amount × n) / O(amount)。要点：求最值时组合/排列顺序不影响结果，所以外层循环写物品或容量都可以；但求方案数时顺序决定含义。`Infinity` 作为「不可达」标记，比 `amount+1` 更易读。"
  },
  "d279": {
    "key": "d279",
    "chapter": "dp",
    "num": "279",
    "name": "完全平方数",
    "fn": "numSquares",
    "params": [
      "n"
    ],
    "types": [
      "number"
    ],
    "returns": "number",
    "compare": "exact",
    "statement": "给你一个整数 `n`，返回**和为 `n` 的完全平方数的最少数量**。\n完全平方数是一个整数，其值等于另一个整数的平方；换句话说，其值等于一个整数自乘的积。例如，1、4、9 和 16 都是完全平方数，而 3 和 11 不是。\n示例\n输入：n = 12\n输出：3\n解释：12 = 4 + 4 + 4\n输入：n = 13\n输出：2\n解释：13 = 4 + 9",
    "complexity": "O(n√n) / O(n)。要点：也可以按「容量在外、物品在内」写，求最值同样正确。数学上还有四平方和定理 O(√n) 的解法，面试提一句即可。"
  },
  "d139": {
    "key": "d139",
    "chapter": "dp",
    "num": "139",
    "name": "单词拆分",
    "fn": "wordBreak",
    "params": [
      "s",
      "wordDict"
    ],
    "types": [
      "string",
      "strArray"
    ],
    "returns": "boolean",
    "compare": "exact",
    "statement": "给你一个字符串 `s` 和一个字符串列表 `wordDict` 作为字典。请你判断是否可以利用字典中出现的单词拼接出 `s`。\n注意：不要求字典中出现的单词全部都使用，并且字典中的单词可以重复使用。\n示例\n输入：s = \"leetcode\"，wordDict = [\"leet\",\"code\"]\n输出：true\n解释：返回 true，因为 \"leetcode\" 可以由 \"leet\" 和 \"code\" 拼接成\n输入：s = \"catsandog\"，wordDict = [\"cats\",\"dog\",\"sand\",\"and\",\"cat\"]\n输出：false",
    "complexity": "O(n² × 切片代价) / O(n)。易错：把 `dp[i]` 的判断漏掉，就变成「整串等于某个单词」。优化：可以先按单词最大长度截断内层循环。"
  },
  "d198": {
    "key": "d198",
    "chapter": "dp",
    "num": "198",
    "name": "打家劫舍",
    "fn": "rob",
    "params": [
      "nums"
    ],
    "types": [
      "array"
    ],
    "returns": "number",
    "compare": "exact",
    "statement": "你是一个专业的小偷，计划偷窃沿街的房屋。每间房内都藏有一定的现金，影响你偷窃的唯一制约因素就是相邻的房屋装有相互连通的防盗系统，如果两间相邻的房屋在同一晚上被小偷闯入，系统会自动报警。\n给定一个代表每个房屋存放金额的非负整数数组，计算你不触动警报装置的情况下，一夜之内能够偷窃到的最高金额。\n示例\n输入：nums = [1,2,3,1]\n输出：4\n解释：偷窃 1 号房屋（金额 1），然后偷窃 3 号房屋（金额 3），最高金额 4\n输入：nums = [2,7,9,3,1]\n输出：12\n解释：偷窃 1 号（2）、3 号（9）、5 号（1），最高金额 12\n图 7-3｜打家劫舍的转移：`dp[i]` 只看前两项，所以能压成两个变量。\nflowchart LR\n  a[\"dp[i-2] + nums[i]：偷这一家\"] --> cur[\"dp[i] = 两者取大\"]\n  b[\"dp[i-1]：不偷这一家\"] --> cur\n  cur --> c[\"只依赖前两项 → 用两个变量滚动，O(1) 空间\"]",
    "complexity": "O(n) / O(1)。易错：`dp[1]` 必须取 `max`，否则 `[2,1,1,2]` 会算错。"
  },
  "d213": {
    "key": "d213",
    "chapter": "dp",
    "num": "213",
    "name": "打家劫舍 II",
    "fn": "rob",
    "params": [
      "nums"
    ],
    "types": [
      "array"
    ],
    "returns": "number",
    "compare": "exact",
    "statement": "你是一个专业的小偷，计划偷窃沿街的房屋，每间房内都藏有一定的现金。这个地方所有的房屋都围成一圈，这意味着第一间房屋和最后一间房屋是相邻的。\n同时，相邻的房屋装有相互连通的防盗系统，如果两间相邻的房屋在同一晚上被小偷闯入，系统会自动报警。\n给定一个代表每个房屋存放金额的非负整数数组，计算你在不触动警报装置的情况下，今晚能够偷窃到的最高金额。\n示例\n输入：nums = [2,3,2]\n输出：3\n解释：不能先偷 1 号（2）再偷 3 号（2），因为它们是相邻的\n输入：nums = [1,2,3,1]\n输出：4",
    "complexity": "O(n) / O(1)。"
  },
  "d337": {
    "key": "d337",
    "chapter": "dp",
    "num": "337",
    "name": "打家劫舍 III",
    "fn": "rob",
    "params": [
      "root"
    ],
    "types": [
      "tree"
    ],
    "returns": "number",
    "compare": "exact",
    "statement": "小偷又发现了一个新的可行窃的地区。这个地区只有一个入口，我们称之为 `root`。\n除了 `root` 之外，每栋房子有且只有一个「父」房子与之相连。一番侦察之后，聪明的小偷意识到「这个地方的所有房屋的排列类似于一棵二叉树」。如果两个直接相连的房子在同一天晚上被打劫，房屋将自动报警。\n给定二叉树的 `root`。返回在不触动警报的情况下，小偷能够盗取的最高金额。\n示例\n输入：root = [3,2,3,null,3,null,1]\n输出：7\n解释：小偷一晚能够盗取的最高金额 3 + 3 + 1 = 7\n输入：root = [3,4,5,1,3,null,1]\n输出：9",
    "complexity": "O(n) / O(h)。易错：用 `Map` 记忆化也能过，但会多一层哈希开销；返回二元组是本题的最优写法，也最能体现「树形 DP 的状态设计」。"
  },
  "d121": {
    "key": "d121",
    "chapter": "dp",
    "num": "121",
    "name": "买卖股票的最佳时机",
    "fn": "maxProfit",
    "params": [
      "prices"
    ],
    "types": [
      "array"
    ],
    "returns": "number",
    "compare": "exact",
    "statement": "给定一个数组 `prices`，它的第 `i` 个元素 `prices[i]` 表示一支给定股票第 `i` 天的价格。\n你只能选择某一天买入这只股票，并选择在未来的某一个不同的日子卖出该股票。设计一个算法来计算你所能获取的最大利润。\n返回你可以从这笔交易中获取的最大利润。如果你不能获取任何利润，返回 `0`。\n示例\n输入：prices = [7,1,5,3,6,4]\n输出：5\n解释：在第 2 天（股票价格 = 1）买入，在第 5 天（股票价格 = 6）卖出，最大利润 6 - 1 = 5\n输入：prices = [7,6,4,3,1]\n输出：0",
    "complexity": "O(n) / O(1)。要点：贪心视角（维护最低价）比 DP 更简洁；DP 视角是 `dp[i][0] = max(dp[i-1][0], -prices[i])`、`dp[i][1] = max(dp[i-1][1], dp[i-1][0]+prices[i])`。两种都能说，面试更稳。"
  },
  "d122": {
    "key": "d122",
    "chapter": "dp",
    "num": "122",
    "name": "买卖股票的最佳时机 II",
    "fn": "maxProfit",
    "params": [
      "prices"
    ],
    "types": [
      "array"
    ],
    "returns": "number",
    "compare": "exact",
    "statement": "给你一个整数数组 `prices`，其中 `prices[i]` 表示某支股票第 `i` 天的价格。\n在每一天，你可以决定是否购买和/或出售股票。你在任何时候最多只能持有一股股票，然而你可以在同一天先购买再出售。返回你能获得的最大利润。\n示例\n输入：prices = [7,1,5,3,6,4]\n输出：7\n解释：第 2 天买入，第 3 天卖出（利润 4）；第 4 天买入，第 5 天卖出（利润 3）；总利润 7\n输入：prices = [1,2,3,4,5]\n输出：4",
    "complexity": "O(n) / O(1)。对比贪心：§6.1.4 的「收集所有正差价」与这里的 DP 完全等价——能用贪心解释清楚的 DP 就是最优解。"
  },
  "d123": {
    "key": "d123",
    "chapter": "dp",
    "num": "123",
    "name": "买卖股票的最佳时机 III",
    "fn": "maxProfit",
    "params": [
      "prices"
    ],
    "types": [
      "array"
    ],
    "returns": "number",
    "compare": "exact",
    "statement": "给定一个数组，它的第 `i` 个元素是一支给定的股票在第 `i` 天的价格。\n设计一个算法来计算你所能获取的最大利润。你最多可以完成两笔交易。\n注意：你不能同时参与多笔交易（你必须在再次购买前出售掉之前的股票）。\n示例\n输入：prices = [3,3,5,0,0,3,1,4]\n输出：6\n解释：在第 4 天（价格 0）买入，第 6 天（价格 3）卖出（利润 3）；第 7 天（1）买入，第 8 天（4）卖出（利润 3）；总利润 6\n输入：prices = [1,2,3,4,5]\n输出：4",
    "complexity": "O(n) / O(1)。易错：四行的顺序不能调换——`buy1` 更新后用新值算 `sell1` 是允许的（同一天买了就卖等于不交易，不影响结果），但写反会用到未定义状态。"
  },
  "d188": {
    "key": "d188",
    "chapter": "dp",
    "num": "188",
    "name": "买卖股票的最佳时机 IV",
    "fn": "maxProfit",
    "params": [
      "k",
      "prices"
    ],
    "types": [
      "number",
      "array"
    ],
    "returns": "number",
    "compare": "exact",
    "statement": "给定一个整数数组 `prices`，它的第 `i` 个元素 `prices[i]` 是一支给定的股票在第 `i` 天的价格。设计一个算法来计算你所能获取的最大利润。你最多可以完成 `k` 笔交易。\n注意：你不能同时参与多笔交易（你必须在再次购买前出售掉之前的股票）。\n示例\n输入：k = 2，prices = [2,4,1]\n输出：2\n输入：k = 2，prices = [3,2,6,5,0,3]\n输出：7",
    "complexity": "O(nk) / O(k)。易错：① `free` 必须初始化为 0（不交易也是合法状态），若也设为 `-Infinity` 会导致全部无解；② `t` 倒序保证「同一天不会反复交易」；③ `k` 超过 `n/2` 时可退化为「不限次数」（122），面试提这一点是加分项。"
  },
  "d309": {
    "key": "d309",
    "chapter": "dp",
    "num": "309",
    "name": "最佳买卖股票时机含冷冻期",
    "fn": "maxProfit",
    "params": [
      "prices"
    ],
    "types": [
      "array"
    ],
    "returns": "number",
    "compare": "exact",
    "statement": "给定一个整数数组 `prices`，其中 `prices[i]` 表示第 `i` 天的股票价格。\n设计一个算法计算出最大利润。在满足以下约束条件下，你可以尽可能地完成更多的交易（多次买卖一支股票）：\n- 卖出股票后，你无法在第二天买入股票（即冷冻期为 1 天）。\n注意：你不能同时参与多笔交易（你必须在再次购买前出售掉之前的股票）。\n示例\n输入：prices = [1,2,3,0,2]\n输出：3\n解释：对应的交易状态为：[买入, 卖出, 冷冻期, 买入, 卖出]",
    "complexity": "O(n) / O(1)。易错：买入只能从 `rest` 转移（不能从 `sold`），这正是「冷冻期」的约束所在。"
  },
  "d714": {
    "key": "d714",
    "chapter": "dp",
    "num": "714",
    "name": "买卖股票的最佳时机含手续费",
    "fn": "maxProfit",
    "params": [
      "prices",
      "fee"
    ],
    "types": [
      "array",
      "number"
    ],
    "returns": "number",
    "compare": "exact",
    "statement": "给定一个整数数组 `prices`，其中 `prices[i]` 表示第 `i` 天的股票价格；整数 `fee` 代表了交易股票的手续费用。\n你可以无限次地完成交易，但是你每笔交易都需要付手续费。如果你已经购买了一个股票，在卖出它之前你就不能再继续购买股票了。返回获得利润的最大值。\n注意：这里的一笔交易指买入持有并卖出的整个过程，每笔交易你只需要为一次支付手续费。\n示例\n输入：prices = [1,3,2,8,4,9]，fee = 2\n输出：8\n解释：买入 prices[0]=1，卖出 prices[3]=8，利润 8-1-2=5；买入 prices[4]=4，卖出 prices[5]=9，利润 9-4-2=3；总利润 8",
    "complexity": "O(n) / O(1)。对比贪心：§6.4.2 的贪心解法用 `buy` 代表成本，与这里的 DP 等价。"
  },
  "d300": {
    "key": "d300",
    "chapter": "dp",
    "num": "300",
    "name": "最长递增子序列",
    "fn": "lengthOfLIS",
    "params": [
      "nums"
    ],
    "types": [
      "array"
    ],
    "returns": "number",
    "compare": "exact",
    "statement": "给你一个整数数组 `nums`，找到其中最长严格递增子序列的长度。\n子序列是由数组派生而来的序列，删除（或不删除）数组中的元素而不改变其余元素的顺序。例如，`[3,6,2,7]` 是数组 `[0,3,1,6,2,2,7]` 的子序列。\n示例\n输入：nums = [10,9,2,5,3,7,101,18]\n输出：4\n解释：最长递增子序列是 [2,3,7,101]，长度为 4\n输入：nums = [7,7,7,7,7]\n输出：1",
    "complexity": "O(n²) / O(n)。进阶：贪心 + 二分（`tails` 数组）可做到 O(n log n)——面试官常追问，值得单独准备："
  },
  "d674": {
    "key": "d674",
    "chapter": "dp",
    "num": "674",
    "name": "最长连续递增序列",
    "fn": "findLengthOfLCIS",
    "params": [
      "nums"
    ],
    "types": [
      "array"
    ],
    "returns": "number",
    "compare": "exact",
    "statement": "给定一个未经排序的整数数组，找到最长且连续递增的子序列，并返回该序列的长度。\n连续递增的子序列可以由两个下标 `l` 和 `r`（`l < r`）确定，如果对于每个 `l <= i < r`，都有 `nums[i] < nums[i + 1]`，那么子序列 `[nums[l], nums[l + 1], ..., nums[r - 1], nums[r]]` 就是连续递增子序列。\n示例\n输入：nums = [1,3,5,4,7]\n输出：3\n解释：最长连续递增序列是 [1,3,5]，长度为 3。尽管 [1,3,5,7] 也是升序的子序列，但它不是连续的\n输入：nums = [2,2,2,2,2]\n输出：1",
    "complexity": "O(n) / O(1)。对比 300：加了「连续」约束，O(n²) 降为 O(n)。"
  },
  "d718": {
    "key": "d718",
    "chapter": "dp",
    "num": "718",
    "name": "最长重复子数组",
    "fn": "findLength",
    "params": [
      "nums1",
      "nums2"
    ],
    "types": [
      "array",
      "array"
    ],
    "returns": "number",
    "compare": "exact",
    "statement": "给两个整数数组 `nums1` 和 `nums2`，返回两个数组中公共的、长度最长的子数组的长度。\n示例\n输入：nums1 = [1,2,3,2,1]，nums2 = [3,2,1,4,7]\n输出：3\n解释：长度最长的公共子数组是 [3,2,1]",
    "complexity": "O(mn) / O(n)。易错：一维滚动时内层必须倒序，否则 `dp[j-1]` 已被本行更新过。"
  },
  "d1143": {
    "key": "d1143",
    "chapter": "dp",
    "num": "1143",
    "name": "最长公共子序列（LCS）",
    "fn": "longestCommonSubsequence",
    "params": [
      "text1",
      "text2"
    ],
    "types": [
      "string",
      "string"
    ],
    "returns": "number",
    "compare": "exact",
    "statement": "给定两个字符串 `text1` 和 `text2`，返回这两个字符串的最长公共子序列的长度。如果不存在公共子序列，返回 `0`。\n一个字符串的子序列是指这样一个新的字符串：它是由原字符串在不改变字符的相对顺序的情况下删除某些字符（也可以不删除任何字符）后组成的新字符串。\n两个字符串的公共子序列是这两个字符串所共同拥有的子序列。\n示例\n输入：text1 = \"abcde\"，text2 = \"ace\"\n输出：3\n解释：最长公共子序列是 \"ace\"，长度为 3\n输入：text1 = \"abc\"，text2 = \"def\"\n输出：0",
    "complexity": "O(mn) / O(mn)（可压成一维，但注意 `dp[j-1]` 与 `dp[j]` 的时序）。要点：LCS 是所有「两个字符串」类题目的母题，72、583、1035、115 都由它变来。"
  },
  "d1035": {
    "key": "d1035",
    "chapter": "dp",
    "num": "1035",
    "name": "不相交的线",
    "fn": "maxUncrossedLines",
    "params": [
      "nums1",
      "nums2"
    ],
    "types": [
      "array",
      "array"
    ],
    "returns": "number",
    "compare": "exact",
    "statement": "在两条独立的水平线上按给定的顺序写下 `nums1` 和 `nums2` 中的整数。\n现在，可以绘制一些连接两个数字 `nums1[i]` 和 `nums2[j]` 的直线，这些直线需要同时满足：\n- `nums1[i] == nums2[j]`；\n- 且绘制的直线不与任何其他连线（非水平线）相交。\n请注意，连线即使在端点也不能相交：每个数字只能属于一条连线。\n以这种方法绘制线条，并返回可以绘制的最大连线数。\n示例\n输入：nums1 = [1,4,2]，nums2 = [1,2,4]\n输出：2\n解释：可以画出两条不交叉的线。但无法画出第三条不相交的直线，因为从 nums1[1]=4 到 nums2[2]=4 的直线将与从 nums1[2]=2 到 nums2[1]=2 的直线相交\n输入：nums1 = [2,5,1,2,5]，nums2 = [10,5,2,1,5,2]\n输出：3",
    "complexity": "O(m × n) 时间，可压缩到 O(n) 空间。"
  },
  "d53": {
    "key": "d53",
    "chapter": "dp",
    "num": "53",
    "name": "最大子数组和（DP 视角）",
    "fn": "maxSubArray",
    "params": [
      "nums"
    ],
    "types": [
      "array"
    ],
    "returns": "number",
    "compare": "exact",
    "statement": "给你一个整数数组 `nums`，请你找出一个具有最大和的连续子数组（子数组最少包含一个元素），返回其最大和。\n示例\n输入：nums = [-2,1,-3,4,-1,2,1,-5,4]\n输出：6\n解释：连续子数组 [4,-1,2,1] 的和最大，为 6",
    "complexity": "O(n) / O(1)。对比贪心：§6.1.3 的「累加为负就清零」与这里 `max(nums[i], prev+nums[i])` 是同一件事的两种表述。"
  },
  "d392": {
    "key": "d392",
    "chapter": "dp",
    "num": "392",
    "name": "判断子序列",
    "fn": "isSubsequence",
    "params": [
      "s",
      "t"
    ],
    "types": [
      "string",
      "string"
    ],
    "returns": "boolean",
    "compare": "exact",
    "statement": "给定字符串 `s` 和 `t`，判断 `s` 是否为 `t` 的子序列。\n字符串的一个子序列是原始字符串删除一些（也可以不删除）字符而不改变剩余字符相对位置形成的新字符串。例如，\"ace\" 是 \"abcde\" 的一个子序列，而 \"aec\" 不是。\n示例\n输入：s = \"abc\"，t = \"ahbgdc\"\n输出：true\n输入：s = \"axc\"，t = \"ahbgdc\"\n输出：false",
    "complexity": "双指针 O(n) / O(1)；DP O(mn)。"
  },
  "d115": {
    "key": "d115",
    "chapter": "dp",
    "num": "115",
    "name": "不同的子序列",
    "fn": "numDistinct",
    "params": [
      "s",
      "t"
    ],
    "types": [
      "string",
      "string"
    ],
    "returns": "number",
    "compare": "exact",
    "statement": "给你两个字符串 `s` 和 `t`，统计并返回在 `s` 的子序列中出现的 `t` 的个数。\n测试用例保证结果符合 32 位有符号整数范围。\n示例\n输入：s = \"rabbbit\"，t = \"rabbit\"\n输出：3\n解释：有 3 种可以从 s 中得到 \"rabbit\" 的方案\n输入：s = \"babgbag\"，t = \"bag\"\n输出：5",
    "complexity": "O(mn) / O(n)。易错：① `dp[0] = 1` 的初值；② 一维写法内层倒序；③ 答案可能超 32 位，LeetCode 保证在 int 范围内。"
  },
  "d583": {
    "key": "d583",
    "chapter": "dp",
    "num": "583",
    "name": "两个字符串的删除操作",
    "fn": "minDistance",
    "params": [
      "word1",
      "word2"
    ],
    "types": [
      "string",
      "string"
    ],
    "returns": "number",
    "compare": "exact",
    "statement": "给定两个单词 `word1` 和 `word2`，返回使得 `word1` 和 `word2` 相同所需的最小步数。每步可以删除任意一个字符串中的一个字符。\n示例\n输入：word1 = \"sea\"，word2 = \"eat\"\n输出：2\n解释：第一步将 \"sea\" 变为 \"ea\"，第二步将 \"eat\" 变为 \"ea\"\n输入：word1 = \"leetcode\"，word2 = \"etco\"\n输出：4",
    "complexity": "O(mn) / O(mn)。要点：也可以直接按「编辑距离只留删除」写，两者等价。"
  },
  "d72": {
    "key": "d72",
    "chapter": "dp",
    "num": "72",
    "name": "编辑距离",
    "fn": "minDistance",
    "params": [
      "word1",
      "word2"
    ],
    "types": [
      "string",
      "string"
    ],
    "returns": "number",
    "compare": "exact",
    "statement": "给你两个单词 `word1` 和 `word2`，请返回将 `word1` 转换成 `word2` 所使用的最少操作数。\n你可以对一个单词进行如下三种操作：\n- 插入一个字符；\n- 删除一个字符；\n- 替换一个字符。\n示例\n输入：word1 = \"horse\"，word2 = \"ros\"\n输出：3\n解释：horse → rorse（替换 h 为 r）→ rose（删除 r）→ ros（删除 e）\n输入：word1 = \"intention\"，word2 = \"execution\"\n输出：5\n图 7-5｜编辑距离的三方向依赖：左（插入）、上（删除）、左上（替换/相同）。\nflowchart TD\n  a[\"dp[i-1][j] + 1：删掉 s[i]\"] --> cur[\"dp[i][j] 取三者最小\"]\n  b[\"dp[i][j-1] + 1：插入 t[j]\"] --> cur\n  c[\"dp[i-1][j-1] + 代价：相同则 0，不同则替换 +1\"] --> cur\n  cur --> n[\"一维压缩：从左到右算 j，必须用临时变量保存左上角旧值\"]",
    "complexity": "O(m × n) 时间，O(n) 空间（滚动数组，注意要保存左上角旧值）。"
  },
  "d647": {
    "key": "d647",
    "chapter": "dp",
    "num": "647",
    "name": "回文子串",
    "fn": "countSubstrings",
    "params": [
      "s"
    ],
    "types": [
      "string"
    ],
    "returns": "number",
    "compare": "exact",
    "statement": "给你一个字符串 `s`，请你统计并返回这个字符串中回文子串的数目。\n回文字符串是正着读和倒过来读一样的字符串。\n子字符串是字符串中的由连续字符组成的一个序列。\n具有不同开始位置或结束位置的子串，即使是由相同的字符组成，也会被视作不同的子串。\n示例\n输入：s = \"abc\"\n输出：3\n解释：三个回文子串：\"a\"、\"b\"、\"c\"\n输入：s = \"aaa\"\n输出：6\n解释：6 个回文子串：\"a\"、\"a\"、\"a\"、\"aa\"、\"aa\"、\"aaa\"",
    "complexity": "中心扩展 O(n²)/O(1)，区间 DP O(n²)/O(n²)。面试优先写中心扩展。"
  },
  "d516": {
    "key": "d516",
    "chapter": "dp",
    "num": "516",
    "name": "最长回文子序列",
    "fn": "longestPalindromeSubseq",
    "params": [
      "s"
    ],
    "types": [
      "string"
    ],
    "returns": "number",
    "compare": "exact",
    "statement": "给你一个字符串 `s`，找出其中最长的回文子序列，并返回该序列的长度。\n子序列定义为：不改变剩余字符顺序的情况下，删除某些字符或者不删除任何字符形成的一个序列。\n示例\n输入：s = \"bbbab\"\n输出：4\n解释：一个可能的最长回文子序列为 \"bbbb\"\n输入：s = \"cbbd\"\n输出：2\n解释：一个可能的最长回文子序列为 \"bb\"",
    "complexity": "O(n²) / O(n²)。易错：`i` 必须从 `n-1` 往 `0` 遍历——因为 `dp[i][j]` 依赖 `dp[i+1][...]`（下一行），顺序反了拿到的是 0。"
  }
};
