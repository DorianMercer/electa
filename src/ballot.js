'use strict';

// The voter's highest-ranked candidate who has not yet been eliminated, or null when the
// ballot is "exhausted" (every ranked candidate is already out of the running).
function firstChoice(ballot, eliminated) {
  for (let i = 0; i < ballot.length; i++) {
    if (!eliminated.has(ballot[i])) return ballot[i];
  }
  return null;
}

module.exports = { firstChoice };
