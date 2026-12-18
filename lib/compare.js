'use strict';

const { round } = require('./structures');

function canonical(value) {
  if (value === null) return 'null';
  if (value === undefined) return 'undefined';
  if (typeof value === 'number') return String(round(value));
  if (typeof value === 'boolean' || typeof value === 'string') return JSON.stringify(value);
  if (Array.isArray(value)) return '[' + value.map(canonical).join(',') + ']';
  if (typeof value === 'object') {
    const keys = Object.keys(value).sort();
    return '{' + keys.map(k => k + ':' + canonical(value[k])).join(',') + '}';
  }
  return String(value);
}

function deepEqual(a, b) {
  return canonical(a) === canonical(b);
}

// For order-insensitive array answers (e.g. all paths, modes), compare as multisets.
function unorderedEqual(a, b) {
  if (!Array.isArray(a) || !Array.isArray(b)) return deepEqual(a, b);
  if (a.length !== b.length) return false;
  const ca = a.map(canonical).sort();
  const cb = b.map(canonical).sort();
  return ca.every((v, i) => v === cb[i]);
}

function compare(actual, expected, strategy) {
  if (strategy === 'unordered') return unorderedEqual(actual, expected);
  return deepEqual(actual, expected);
}

module.exports = { canonical, deepEqual, unorderedEqual, compare };
