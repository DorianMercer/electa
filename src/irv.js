'use strict';

const { countRound, standings } = require('./round');

// Instant-runoff (ranked-choice) tabulation. Each ballot is an ordered list of preferences.
// A candidate with more than half the continuing votes wins; otherwise the lowest candidate
// is eliminated and their ballots transfer to each voter's next surviving choice. Returns
// the winner and a full round-by-round record.
function tabulate(ballots, candidates) {
  const eliminated = new Set();
  const rounds = [];
  while (true) {
    const { tally, continuing } = countRound(ballots, eliminated);
    const board = standings(candidates, eliminated, tally);
    const leader = board[0] || null;
    const majority = !!leader && continuing > 0 && leader.votes * 2 > continuing;
    let eliminatedThis = null;
    if (!majority && board.length > 1) {
      eliminatedThis = board[board.length - 1].candidate;
    }
    rounds.push({
      standings: board,
      continuing,
      exhausted: ballots.length - continuing,
      eliminated: eliminatedThis,
      majority,
    });
    if (majority || board.length <= 1) {
      return { winner: leader ? leader.candidate : null, rounds };
    }
    eliminated.add(eliminatedThis);
  }
}

module.exports = { tabulate };
