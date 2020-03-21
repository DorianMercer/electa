# Instant-runoff

`tabulate(ballots, candidates)` runs rounds until a candidate has more than half of the
continuing ballots. Each round: `countRound` tallies first choices (`firstChoice` skips
eliminated candidates); if no majority, the trailing candidate in `standings` is eliminated
and the loop repeats, transferring ballots to their next surviving preference. Exhausted
ballots lower the majority threshold rather than counting for anyone.
