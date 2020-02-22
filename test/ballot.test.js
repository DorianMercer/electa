'use strict';
const { firstChoice } = require('../src/ballot');
check(firstChoice(['A', 'B', 'C'], new Set()) === 'A', 'top choice with none eliminated');
check(firstChoice(['A', 'B', 'C'], new Set(['A'])) === 'B', 'skips an eliminated candidate');
check(firstChoice(['A', 'B'], new Set(['A', 'B'])) === null, 'exhausted ballot returns null');
