'use strict';

// Definition for a binary tree node.
function TreeNode(val, left, right) {
  this.val = val === undefined ? 0 : val;
  this.left = left === undefined ? null : left;
  this.right = right === undefined ? null : right;
  this.next = null; // used by problems 116 / 117
}

// Definition for an N-ary tree node (LeetCode style: val + children[]).
function NaryNode(val, children) {
  this.val = val === undefined ? 0 : val;
  this.children = children === undefined ? [] : children;
}

// Guard against cyclic or malformed structures returned by user code.
// Without this, a self-referencing `next`/`left` pointer makes serialization
// loop forever and hangs the whole verifier.
const MAX_NODES = 100000;
function visit(seen, node) {
  if (node === null || node === undefined) return;
  if (seen.has(node)) throw new Error('检测到环形或共享节点结构（序列化中止）');
  seen.add(node);
  if (seen.size > MAX_NODES) throw new Error('结构过大（超过 ' + MAX_NODES + ' 个节点）');
}

// Build a binary tree from LeetCode level-order array, e.g. [3,9,20,null,null,15,7].
function buildBinary(arr) {
  if (!Array.isArray(arr) || arr.length === 0 || arr[0] === null) return null;
  const root = new TreeNode(arr[0]);
  const q = [root];
  let head = 0;
  let i = 1;
  while (head < q.length && i < arr.length) {
    const node = q[head++];
    if (i < arr.length && arr[i] !== null) { node.left = new TreeNode(arr[i]); q.push(node.left); }
    i++;
    if (i < arr.length && arr[i] !== null) { node.right = new TreeNode(arr[i]); q.push(node.right); }
    i++;
  }
  return root;
}

// Build an N-ary tree from nested {val, children} JSON.
function buildNary(obj) {
  if (!obj || typeof obj !== 'object') return null;
  const node = new NaryNode(obj.val, []);
  for (const child of (obj.children || [])) node.children.push(buildNary(child));
  return node;
}

// Serialize a binary tree to LeetCode level-order array (trailing nulls trimmed).
function serializeBinary(root, seen = new Set()) {
  if (!root) return [];
  const res = [];
  const q = [root];
  let head = 0;
  while (head < q.length) {
    const node = q[head++];
    if (node === null || node === undefined) { res.push(null); continue; }
    visit(seen, node);
    res.push(node.val);
    q.push(node.left || null);
    q.push(node.right || null);
  }
  while (res.length && res[res.length - 1] === null) res.pop();
  return res;
}

// Serialize a binary tree WITH next pointers, matching LeetCode 116/117 format:
// level values joined, '#' marks end of each level.
function serializeWithNext(root, seen = new Set()) {
  if (!root) return [];
  const res = [];
  let levelStart = root;
  while (levelStart) {
    let node = levelStart;
    let nextLevelStart = null;
    while (node) {
      visit(seen, node);
      res.push(node.val);
      if (!nextLevelStart) {
        if (node.left) nextLevelStart = node.left;
        else if (node.right) nextLevelStart = node.right;
      }
      node = node.next;
    }
    res.push('#');
    levelStart = nextLevelStart;
  }
  return res;
}

// Serialize an N-ary tree to nested {val, children} JSON.
function serializeNary(root, seen = new Set()) {
  if (!root) return null;
  visit(seen, root);
  const children = Array.isArray(root.children) ? root.children : [];
  return { val: root.val, children: Array.from(children, c => serializeNary(c, seen)) };
}

// Find the first node with the given value in a binary tree (for p/q node-ref params).
// Iterative DFS avoids stack overflow on deep/skewed trees.
function findNodeByValue(root, value) {
  if (!root) return null;
  const seen = new Set();
  const stack = [root];
  while (stack.length) {
    const node = stack.pop();
    if (seen.has(node)) throw new Error('检测到环形树结构（查找中止）');
    seen.add(node);
    if (node.val === value) return node;
    if (node.right) stack.push(node.right);
    if (node.left) stack.push(node.left);
  }
  return null;
}

// Convert a case's serialized args into runtime args based on declared types.
// `parseJson` lets the runner clone arrays inside the VM realm, so `arr instanceof Array`
// also holds for user solutions (host-realm arrays would fail that check).
function materializeArgs(rawArgs, types, parseJson = JSON.parse) {
  const args = [];
  let primaryTree = null;
  for (let i = 0; i < types.length; i++) {
    const t = types[i];
    const raw = rawArgs[i];
    if (t === 'tree') {
      const tree = buildBinary(raw);
      if (!primaryTree) primaryTree = tree;
      args.push(tree);
    } else if (t === 'nary') {
      args.push(buildNary(raw));
    } else if (t === 'array' || t === 'board' || t === 'matrix' || t === 'arrayOfPair') {
      // Deep copy: nested arrays share row references with a shallow slice, so an
      // in-place mutation by one solution would corrupt shared case data and every
      // later execution. Full isolation is required.
      args.push(Array.isArray(raw) ? parseJson(JSON.stringify(raw)) : raw);
    } else if (t === 'number') {
      args.push(raw);
    } else if (t === 'nodeRef') {
      args.push(primaryTree ? findNodeByValue(primaryTree, raw) : null);
    } else {
      args.push(raw);
    }
  }
  return args;
}

// Normalize a solution's output into a JSON-comparable value based on return type.
function normalizeOutput(value, returnType) {
  switch (returnType) {
    case 'tree': return serializeBinary(value);
    case 'treeWithNext': return serializeWithNext(value);
    case 'nary': return serializeNary(value);
    case 'node': return value ? value.val : null;
    case 'array': return normalizeArray(value);
    case 'number':
    case 'boolean': return value;
    default: return toPlain(value);
  }
}

function toPlain(v, seen = new Set(), depth = 0) {
  if (v === null || v === undefined) return v;
  if (typeof v !== 'object') return v;
  if (depth > 200) throw new Error('返回结构嵌套过深');
  visit(seen, v);
  if (Array.isArray(v)) return Array.from(v, x => toPlain(x, seen, depth + 1));
  const out = {};
  for (const k of Object.keys(v)) {
    if (k === 'left' || k === 'right' || k === 'next' || k === 'children' || k === 'val') continue;
    out[k] = toPlain(v[k], seen, depth + 1);
  }
  return out;
}

function normalizeArray(arr, depth = 0) {
  if (!Array.isArray(arr)) return arr;
  if (depth > 200) throw new Error('返回数组嵌套过深');
  // Array.from keeps the normalized output in the host realm (not the VM realm).
  return Array.from(arr, item => {
    if (item !== null && typeof item === 'object' && 'val' in item) {
      // array of tree nodes -> serialize each (each element starts a fresh seen-set)
      return serializeBinary(item);
    }
    if (Array.isArray(item)) return normalizeArray(item, depth + 1);
    if (typeof item === 'number') return round(item);
    return item;
  });
}

function round(n) {
  // tolerate floating error (e.g. 14.50000 vs 14.5)
  return Math.abs(n) < 1e-9 ? 0 : Math.round(n * 1e6) / 1e6;
}

module.exports = {
  TreeNode, NaryNode,
  buildBinary, buildNary, serializeBinary, serializeWithNext, serializeNary,
  findNodeByValue, materializeArgs, normalizeOutput, round,
};
