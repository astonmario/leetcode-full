#!/usr/bin/env node
'use strict';

// Local LeetCode verifier — completely offline, independent application.
// Usage:
//   node verify.js 102       verify a problem by id (tree chapter / unique ids)
//   node verify.js b77       backtracking 77;  g53 greedy 53;  d53 DP 53
//   node verify.js all       verify all problems
//   node verify.js list      list all problems

const fs = require('node:fs');
const path = require('node:path');
const ROOT = __dirname;
const CONFIG = require('./config/problems');
const { createExecutor } = require('./lib/runner');
const { compare, canonical } = require('./lib/compare');

const problemsDir = path.join(ROOT, 'problems');
const answersDir = path.join(ROOT, 'answers');
const casesDir = path.join(ROOT, 'cases');

let solutionFolders = null;
function findSolutionFolder(key) {
  if (!solutionFolders) {
    solutionFolders = new Map();
    for (const d of fs.readdirSync(problemsDir)) {
      const k = d.split('_')[0];
      if (!solutionFolders.has(k)) solutionFolders.set(k, d);
    }
  }
  const dir = solutionFolders.get(key);
  return dir ? path.join(problemsDir, dir) : null;
}
function readFile(fp) { return fs.readFileSync(fp, 'utf-8'); }

// Resolve a user-facing id to a config key.
function resolveKey(id) {
  const raw = String(id).trim();
  if (CONFIG[raw]) return raw;
  const lower = raw.toLowerCase();
  if (CONFIG[lower]) return lower;
  const bare = String(Number(lower.replace(/^[a-z]/i, '')));
  const match = Object.keys(CONFIG).filter(k => CONFIG[k].num === bare);
  return match.length === 1 ? match[0] : null;
}

function verifyProblem(key, opts = {}) {
  const cfg = CONFIG[key];
  if (!cfg) return { key, error: `未知题号 ${key}` };
  const caseFile = path.join(casesDir, `${key}.json`);
  const answerFile = path.join(answersDir, `${key}.js`);
  if (!fs.existsSync(caseFile) || !fs.existsSync(answerFile)) {
    return { key, error: '用例或参考解缺失' };
  }
  const caseData = JSON.parse(readFile(caseFile));
  const answerSrc = readFile(answerFile);

  let solutionSrc = answerSrc;
  if (typeof opts.solutionSrc === 'string') {
    solutionSrc = opts.solutionSrc;
  } else {
    const folder = findSolutionFolder(key);
    if (folder) {
      const solFile = path.join(folder, 'solution.js');
      if (fs.existsSync(solFile)) solutionSrc = readFile(solFile);
    }
  }

  const timeoutMs = opts.timeoutMs === undefined ? 1000 : opts.timeoutMs;
  const results = [];
  let hitTimeout = false;
  const selfCheck = { pass: 0, total: 0, mismatches: [] };
  const runAnswer = createExecutor(answerSrc, cfg.fn, cfg.returns, timeoutMs);
  const runSolution = createExecutor(solutionSrc, cfg.fn, cfg.returns, timeoutMs);
  const solutionSetupError = runSolution.setupError;

  for (const tc of caseData.cases) {
    const source = tc.source || 'random';
    if (hitTimeout) {
      results.push({ label: tc.label, pass: false, detail: '超时（前序用例已超时，跳过）', source });
      continue;
    }
    if (solutionSetupError) {
      // A syntax error / missing function can never pass; skip running the reference solution.
      const msg = solutionSetupError.message || String(solutionSetupError);
      if (/timed out|timeout/i.test(msg)) {
        results.push({ label: tc.label, pass: false, detail: '超时（可能死循环）', source });
        hitTimeout = true;
      } else {
        results.push({ label: tc.label, pass: false, detail: `运行异常: ${msg}`, source });
      }
      continue;
    }
    const expExec = runAnswer(tc.args, cfg.types);
    const actExec = runSolution(tc.args, cfg.types);

    let expected = null;
    let expectedSource = '对拍';
    if (tc.source === 'handbook' && tc.expected !== null && tc.expected !== undefined && !expExec.error) {
      // Independent check: the reference solution must reproduce the handbook's stated output.
      selfCheck.total++;
      const refNorm = expExec.result;
      const ok = compare(refNorm, tc.expected, cfg.compare);
      if (ok) selfCheck.pass++;
      else selfCheck.mismatches.push({ label: tc.label, expected: canonical(tc.expected), actual: canonical(refNorm) });
      expected = tc.expected;
      expectedSource = '手册';
    } else if (!expExec.error) {
      expected = expExec.result;
    }

    let pass = false;
    let detail = '';
    if (expExec.error) {
      const msg = expExec.error.message || String(expExec.error);
      detail = `参考解自身异常: ${msg}`;
      if (/timed out|timeout/i.test(msg)) hitTimeout = true;
    } else if (actExec.error) {
      const msg = actExec.error.message || String(actExec.error);
      if (/timed out|timeout/i.test(msg)) {
        detail = '超时（可能死循环）'; hitTimeout = true;
      } else {
        detail = `运行异常: ${msg}`;
      }
    } else {
      pass = compare(actExec.result, expected, cfg.compare);
      if (!pass) detail = `${expectedSource}期望 ${canonical(expected)}，实际 ${canonical(actExec.result)}`;
    }
    results.push({ label: tc.label, pass, detail, source });
  }

  const passed = results.filter(r => r.pass).length;
  const total = results.length;
  return {
    key, num: cfg.num, name: cfg.name, fn: cfg.fn,
    passed, total,
    accuracy: total ? Math.round((passed / total) * 1000) / 10 : 0,
    results, selfCheck,
  };
}

function formatReport(r, opts = {}) {
  const lines = [];
  const bar = '='.repeat(60);
  lines.push(bar);
  lines.push(`题 ${r.num} [${r.key}]  ${r.name || ''}  (${r.fn || ''})`);
  if (r.error) { lines.push(`  [错误] ${r.error}`); return lines.join('\n'); }
  lines.push(`  准确度: ${r.accuracy}%  (${r.passed}/${r.total} 用例通过)`);
  if (r.selfCheck && r.selfCheck.total) {
    lines.push(`  手册示例校验: ${r.selfCheck.pass}/${r.selfCheck.total} 参考解与手册输出一致`);
    for (const m of r.selfCheck.mismatches) {
      lines.push(`    [警告] 参考解与手册不符(${m.label}) — 手册 ${m.expected}，参考解 ${m.actual}`);
    }
  }
  for (const t of r.results) {
    if (opts.quiet && t.pass) continue;
    const mark = t.pass ? 'PASS' : 'FAIL';
    const src = t.source === 'handbook' ? '手册' : t.source === 'boundary' ? '边界' : '随机';
    lines.push(`    [${mark}] ${t.label}(${src})${t.detail ? '  — ' + t.detail : ''}`);
  }
  return lines.join('\n');
}

function main() {
  const args = process.argv.slice(2);
  const quiet = args.includes('--quiet') || args.includes('-q');
  const target = args.find(a => !a.startsWith('-'));
  if (!target) {
    console.log('用法: node verify.js <题号|all|list> [--quiet]');
    console.log('  node verify.js 102    验证单题');
    console.log('  node verify.js b77     回溯77 / g53 贪心53 / d53 动态规划53');
    console.log('  node verify.js all    验证全部（加 --quiet 仅显示未通过用例和汇总）');
    console.log('  node verify.js list   列出全部题目');
    process.exit(1);
  }
  if (target.toLowerCase() === 'list') {
    const groups = {};
    for (const [k, c] of Object.entries(CONFIG)) {
      (groups[c.chapter] ||= []).push(`${k}(${c.num}) ${c.name}`);
    }
    const labels = { tree: '二叉树', backtrack: '回溯', greedy: '贪心', dp: '动态规划' };
    for (const [ch, items] of Object.entries(groups)) {
      console.log(`\n${labels[ch] || ch} ${items.length} 题：`);
      items.forEach(s => console.log('  ' + s));
    }
    process.exit(0);
  }

  let keys = [];
  if (target.toLowerCase() === 'all') {
    keys = Object.keys(CONFIG);
  } else {
    const k = resolveKey(target);
    if (!k) {
      const bare = String(Number(target.replace(/^[a-z]/i, '')));
      const ambiguous = Object.keys(CONFIG).filter(kk => CONFIG[kk].num === bare);
      if (ambiguous.length > 1) {
        console.log(`题号 ${bare} 在多个专题出现，请加前缀区分：`);
        ambiguous.forEach(kk => console.log(`  node verify.js ${kk}  # ${CONFIG[kk].chapter}: ${CONFIG[kk].name}`));
        process.exit(1);
      }
      console.log(`未知题号 ${target}`);
      process.exit(1);
    }
    keys = [k];
  }

  const reports = keys.map(k => verifyProblem(k));
  for (const r of reports) console.log(formatReport(r, { quiet }));

  if (target.toLowerCase() === 'all') {
    const ok = reports.filter(r => !r.error && r.accuracy === 100).length;
    const avg = reports.length ? Math.round(reports.reduce((s, r) => s + (r.accuracy || 0), 0) / reports.length * 10) / 10 : 0;
    const withExamples = reports.filter(r => r.selfCheck && r.selfCheck.total);
    const exOk = withExamples.filter(r => r.selfCheck.pass === r.selfCheck.total).length;
    const exMismatch = reports.reduce((s, r) => s + (r.selfCheck ? r.selfCheck.mismatches.length : 0), 0);
    console.log('='.repeat(60));
    console.log(`总计: ${ok}/${reports.length} 题全通过，平均准确度 ${avg}%`);
    console.log(`手册示例独立校验: ${exOk}/${withExamples.length} 题参考解与手册一致，不符项 ${exMismatch}`);
  }
  const allPerfect = reports.every(r => !r.error && r.accuracy === 100);
  process.exitCode = allPerfect ? 0 : 1;
}

module.exports = { verifyProblem, formatReport, resolveKey };
if (require.main === module) main();
