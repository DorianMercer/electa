'use strict';
const { countRound, standings } = require('./round');
function tabulate(ballots, candidates) {
  const { tally } = countRound(ballots, new Set());
  return { winner: standings(candidates, new Set(), tally)[0].candidate, rounds: [] };
}
module.exports = { tabulate };
