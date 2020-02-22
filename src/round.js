'use strict';

const { firstChoice } = require('./ballot');

// Tally first-choice votes among the continuing candidates for a single round. Exhausted
// ballots are counted separately (they no longer contribute to the majority threshold).
function countRound(ballots, eliminated) {
  const tally = {};
  let continuing = 0;
  for (let i = 0; i < ballots.length; i++) {
    const choice = firstChoice(ballots[i], eliminated);
    if (choice === null) continue;
    tally[choice] = (tally[choice] || 0) + 1;
    continuing += 1;
  }
  return { tally, continuing };
}

// Standings for a round, strongest first; ties are broken alphabetically so the result is
// deterministic (the trailing candidate is the one eliminated next).
function standings(candidates, eliminated, tally) {
  return candidates
    .filter((c) => !eliminated.has(c))
    .map((c) => ({ candidate: c, votes: tally[c] || 0 }))
    .sort((a, b) => b.votes - a.votes || a.candidate.localeCompare(b.candidate));
}

module.exports = { countRound, standings };
