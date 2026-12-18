'use strict';

const vm = require('node:vm');
const { TreeNode, NaryNode, materializeArgs, normalizeOutput } = require('./structures');

// One shared invocation script: each run calls the solution with the fresh args
// placed on the context global. Compiled once, reused for every case/context.
const INVOKE_SCRIPT = new vm.Script('globalThis.__result = globalThis.__fn(...globalThis.__args);', {
  filename: 'invoke.js',
});

// Compile a solution once and return a function that runs it against fresh args.
// Reusing one VM context + compiled script per solution avoids re-parsing the source
// and rebuilding the realm for every test case (~16 cases x 2 solutions per problem).
function createExecutor(solutionSrc, fnName, returnType, timeoutMs = 1000) {
  let context = null;
  let setupError = null;
  let parseJson = JSON.parse;

  try {
    const defScript = new vm.Script(
      solutionSrc + '\n;globalThis.__fn = ' + fnName + ';',
      { filename: fnName + '.js' }
    );
    const sandbox = {
      TreeNode,
      Node: TreeNode, // LeetCode 116/117 refer to the node class as `Node`
      NaryNode,
      console: { log() {}, warn() {}, error() {} },
    };
    context = vm.createContext(sandbox);
    // Clone arrays with the context's own JSON.parse so they belong to the VM realm.
    parseJson = vm.runInContext('(function (s) { return JSON.parse(s); })', context);
    defScript.runInContext(context, { timeout: timeoutMs });
  } catch (err) {
    setupError = err;
  }

  function executeCase(rawArgs, types) {
    if (setupError) return { result: undefined, error: setupError };
    const args = materializeArgs(rawArgs, types, parseJson);
    context.__args = args;
    context.__result = undefined;
    try {
      INVOKE_SCRIPT.runInContext(context, { timeout: timeoutMs });
      // For void functions that mutate their first argument in place (e.g. solveSudoku),
      // the observable result is the mutated argument, not the return value.
      const result = returnType === 'void'
        ? normalizeOutput(args[0], 'array')
        : normalizeOutput(context.__result, returnType);
      return { result, error: null };
    } catch (err) {
      return { result: undefined, error: err };
    }
  }
  // Expose compile/load failures so callers can short-circuit without running cases.
  executeCase.setupError = setupError;
  return executeCase;
}

// Backwards-compatible one-shot helper. Prefer createExecutor when running many cases.
function execute(solutionSrc, fnName, rawArgs, types, returnType, timeoutMs = 1000) {
  return createExecutor(solutionSrc, fnName, returnType, timeoutMs)(rawArgs, types);
}

module.exports = { execute, createExecutor };
