#!/usr/bin/env node
'use strict';
const { tabulate } = require('../src/irv');
// Demo: a small ranked-choice election.
const ballots = [['A', 'B'], ['A', 'B'], ['A', 'C'], ['B', 'A'], ['B', 'C'], ['C', 'B'], ['C', 'A']];
const result = tabulate(ballots, ['A', 'B', 'C']);
console.log('winner: ' + result.winner + ' in ' + result.rounds.length + ' round(s)');
result.rounds.forEach((r, i) => {
  console.log('round ' + (i + 1) + ': ' + r.standings.map((s) => s.candidate + '=' + s.votes).join('  ') + (r.eliminated ? '  (out: ' + r.eliminated + ')' : ''));
});
