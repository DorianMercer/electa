'use strict';
const { tabulate } = require('../src/irv');
// clean first-round majority
let r = tabulate([['A'], ['A'], ['B']], ['A', 'B']);
check(r.winner === 'A' && r.rounds.length === 1, 'first-round majority ends it');
// elimination + transfer decides the race
r = tabulate([['A', 'B'], ['A', 'B'], ['B', 'A'], ['B', 'A'], ['C', 'A']], ['A', 'B', 'C']);
check(r.rounds.length === 2, 'no first-round majority -> a second round');
check(r.rounds[0].eliminated === 'C', 'the lowest candidate is eliminated first');
check(r.winner === 'A', 'the transferred C ballot elects A');
// a ballot exhausts when its only ranked choice is eliminated
r = tabulate([['A'], ['A'], ['B'], ['C']], ['A', 'B', 'C']);
check(r.rounds[1].exhausted === 1, 'one ballot exhausts in round two');
check(r.winner === 'A', 'A wins once the field narrows');
