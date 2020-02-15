'use strict';
// Tiny assertion runner: each test file calls the global `check`.
let passed = 0;
let failed = 0;
global.check = function (cond, msg) {
  if (cond) { passed += 1; }
  else { failed += 1; console.error('FAIL: ' + msg); }
};
const fs = require('fs');
const path = require('path');
const dir = __dirname;
fs.readdirSync(dir).filter((f) => f.endsWith('.test.js')).forEach((f) => require(path.join(dir, f)));
if (failed) { console.error(failed + ' checks failed'); process.exit(1); }
console.log('all ' + passed + ' checks passed');
