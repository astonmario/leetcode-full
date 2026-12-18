#!/usr/bin/env node
'use strict';

// Self-test for the verifier and the bundled problem set.
// Run: node test.js   (or npm test)

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ROOT = __dirname;
const CONFIG = require('./config/problems');
const { verifyProblem, resolveKey } = require('./verify');
const { createExecutor } = require('./lib/runner');
const { compare, canonical } = require('./lib/compare');
const { buildBinary, serializeBinary, findNodeByValue } = require('./lib/structures');

let passed = 0;
let failed = 0;

function test(name, fn) {
  const start = performance.now();
  try {
    fn();
    passed++;
    console.log(`  PASS ${name} (${Math.round(performance.now() - start)}ms)`);
  } catch (err) {
    failed++;
    console.error(`  FAIL ${name}\n       ${err.message}`);
  }
}

function readSolutionPath(key) {
  const dirs = fs.readdirSync(path.join(ROOT, 'problems')).filter(d => d.startsWith(key + '_'));
  assert.equal(dirs.length, 1, `${key} 应有唯一题目目录`);
  return path.join(ROOT, 'problems', dirs[0], 'solution.js');
}

console.log('项目数据完整性');
test('105 题元数据、用例、参考解、练习骨架齐全且一致', () => {
  const keys = Object.keys(CONFIG);
  assert.equal(keys.length, 105);
  const chapters = {};
  let totalCases = 0;
  let handbookComparable = 0;
  for (const key of keys) {
    const cfg = CONFIG[key];
    chapters[cfg.chapter] = (chapters[cfg.chapter] || 0) + 1;
    const casePath = path.join(ROOT, 'cases', key + '.json');
    const answerPath = path.join(ROOT, 'answers', key + '.js');
    assert.ok(fs.existsSync(casePath), `缺少用例 ${key}`);
    assert.ok(fs.existsSync(answerPath), `缺少参考解 ${key}`);
    assert.ok(fs.existsSync(readSolutionPath(key)), `缺少练习骨架 ${key}`);
    const data = JSON.parse(fs.readFileSync(casePath, 'utf8'));
    assert.equal(data.fn, cfg.fn, `${key} fn 不一致`);
    assert.deepEqual(data.types, cfg.types, `${key} types 不一致`);
    assert.equal(data.returns, cfg.returns, `${key} returns 不一致`);
    assert.equal(data.compare, cfg.compare, `${key} compare 不一致`);
    assert.ok(data.cases.length > 0, `${key} 无用例`);
    totalCases += data.cases.length;
    handbookComparable += data.cases.filter(
      c => c.source === 'handbook' && c.expected !== null && c.expected !== undefined
    ).length;
  }
  assert.deepEqual(chapters, { tree: 35, backtrack: 15, greedy: 18, dp: 37 });
  assert.equal(totalCases, 1650);
  assert.equal(handbookComparable, 152);
});

test('题号解析：前缀、大小写、前导零、歧义题号', () => {
  assert.equal(resolveKey('102'), '102');
  assert.equal(resolveKey('b77'), 'b77');
  assert.equal(resolveKey('B77'), 'b77');
  assert.equal(resolveKey('g53'), 'g53');
  assert.equal(resolveKey('53'), null);
  assert.equal(resolveKey('0102'), '102');
  assert.equal(resolveKey('nope'), null);
});

console.log('\n比较器与数据结构');
test('canonical/compare：undefined 不等于 null，浮点容差，顺序无关比较', () => {
  assert.notEqual(canonical(undefined), canonical(null));
  assert.equal(compare(undefined, null, 'exact'), false);
  assert.equal(compare(undefined, undefined, 'exact'), true);
  assert.equal(compare([[1.0000001]], [[1]], 'exact'), true);
  assert.equal(compare([[1, 2], [3]], [[3], [1, 2]], 'unordered'), true);
  assert.equal(compare([1, 2], [2, 1], 'exact'), false);
});

test('二叉树构建 / 序列化 / 按值查找', () => {
  const root = buildBinary([3, 9, 20, null, null, 15, 7]);
  assert.deepEqual(serializeBinary(root), [3, 9, 20, null, null, 15, 7]);
  assert.equal(findNodeByValue(root, 15).val, 15);
  assert.equal(findNodeByValue(root, 99), null);
  assert.deepEqual(serializeBinary(null), []);
});

test('环形返回结构会被检测并中止', () => {
  const a = { val: 1, left: null, right: null };
  a.left = a;
  assert.throws(() => serializeBinary(a), /环形/);
  const root = buildBinary([1, 2, 3]);
  root.left.left = root;
  assert.throws(() => findNodeByValue(root, 9), /环形/);
});

console.log('\n沙箱运行器');
test('参数跨用例隔离且数组属于 VM realm', () => {
  const run = createExecutor(
    'var f = function (a) { a.push(99); return [a instanceof Array, a.length]; };',
    'f', 'array'
  );
  const r1 = run([[1, 2]], ['array']);
  const r2 = run([[1, 2]], ['array']);
  assert.equal(r1.error, null);
  assert.deepEqual(r1.result, [true, 3]);
  assert.deepEqual(r2.result, [true, 3]);
});

test('语法错误 / 运行时错误 / 超时 / void 原地修改', () => {
  const badSyntax = createExecutor('var f = function ( {', 'f', 'number');
  assert.ok(badSyntax.setupError instanceof SyntaxError);

  const errRun = createExecutor('var f = function () { throw new Error("boom"); };', 'f', 'number');
  assert.match(errRun([], []).error.message, /boom/);

  const loop = createExecutor('var f = function () { while (true) {} };', 'f', 'number', 120);
  assert.match(loop([], []).error.message, /timed out|timeout/i);

  const voidRun = createExecutor('var f = function (b) { b[0][0] = 7; };', 'f', 'void');
  assert.deepEqual(voidRun([[[1, 2]]], ['board']).result, [[7, 2]]);
});

console.log('\n参考解与练习骨架全量自测');
test('105/105 参考解满分，152/152 手册示例一致', () => {
  const keys = Object.keys(CONFIG);
  let perfect = 0;
  let selfPass = 0;
  let selfTotal = 0;
  const failures = [];
  for (const key of keys) {
    const src = fs.readFileSync(path.join(ROOT, 'answers', key + '.js'), 'utf8');
    const r = verifyProblem(key, { solutionSrc: src });
    if (!r.error && r.accuracy === 100) perfect++;
    else failures.push(`${key}: ${r.error || r.accuracy + '%'}`);
    if (r.selfCheck) {
      selfPass += r.selfCheck.pass;
      selfTotal += r.selfCheck.total;
    }
  }
  assert.equal(perfect, 105, failures.join('; '));
  assert.equal(selfTotal, 152);
  assert.equal(selfPass, 152);
});

test('练习骨架 0 题满分（空实现不能误过）', () => {
  const perfect = [];
  for (const key of Object.keys(CONFIG)) {
    const r = verifyProblem(key);
    if (!r.error && r.accuracy === 100) perfect.push(key);
  }
  assert.deepEqual(perfect, []);
});

console.log(`\n结果: ${passed} 通过, ${failed} 失败`);
process.exitCode = failed ? 1 : 0;
